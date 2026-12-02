import { Petals } from "@/components/decor/petals";
import { PREMIUM_SECTIONS } from "@/features/billing/entitlements";
import { getTemplate, resolveTheme } from "@/features/templates/registry";
import { templateSectionOverrides } from "@/features/templates/overrides";
import { cn } from "@/lib/utils";
import { LazyMusicPlayer } from "./components/music-player-lazy";
import { INVITATION_FONTS } from "./fonts";
import { defaultSections } from "./sections/registry";
import type { Invitation, RenderMode } from "./types";

/**
 * Render một thiệp từ dữ liệu JSON: template → theme (CSS variables) → danh sách section.
 * Dùng chung cho trang thiệp công khai (page), xem thử/editor (embedded) và thẻ mẫu (thumbnail).
 * embedded: bìa cao bằng khung xem trước (--inv-embed-h, mặc định 78svh — khớp max-h của khung điện thoại).
 */
export function InvitationRenderer({
  invitation,
  mode = "page",
  className,
}: {
  invitation: Invitation;
  mode?: RenderMode;
  className?: string;
}) {
  const template = getTemplate(invitation.templateId);
  const theme = resolveTheme(template, invitation.theme);
  const overrides = templateSectionOverrides[template.id] ?? {};
  const thumbnail = mode === "thumbnail";

  const fonts = [theme.headingFont, theme.bodyFont, theme.scriptFont].map((k) => INVITATION_FONTS[k]);

  const style = {
    "--inv-primary": theme.primary,
    "--inv-accent": theme.accent,
    "--inv-bg": theme.background,
    "--inv-fg": theme.foreground,
    "--inv-font-heading": `var(${INVITATION_FONTS[theme.headingFont].cssVar})`,
    "--inv-font-body": `var(${INVITATION_FONTS[theme.bodyFont].cssVar})`,
    "--inv-font-script": `var(${INVITATION_FONTS[theme.scriptFont].cssVar})`,
    // Bìa: đầy màn hình (trừ header) — hoặc đầy khung khi là thumbnail
    "--inv-cover-h": thumbnail ? "100%" : mode === "embedded" ? "var(--inv-embed-h, 78svh)" : "calc(100svh - var(--header-h))",
    // Lớp hoa rơi dính theo khung nhìn: trang thật dính dưới header, khung xem trước dính ở đỉnh khung
    "--inv-sticky-top": mode === "page" ? "var(--header-h)" : "0px",
  } as React.CSSProperties;

  const premium = invitation.plan === "premium";
  const sections = invitation.sections.filter(
    (s) => s.enabled && (!thumbnail || s.type === "cover") && (premium || !PREMIUM_SECTIONS.includes(s.type)),
  );

  return (
    <div
      data-template={template.id}
      data-ornament={template.ornament}
      data-inv-mode={mode}
      style={style}
      className={cn(
        ...fonts.map((f) => f.className),
        "group/inv @container bg-inv-bg font-inv-body text-inv-fg",
        thumbnail && "h-full *:h-full",
        className,
      )}
    >
      {/* Hoa rơi phủ toàn thiệp khi cuộn: lớp sticky cao bằng khung nhìn, margin âm để không chiếm chỗ.
          pointer-events-none → không chặn thao tác (RSVP, nút…). Tắt ở thumbnail & khi giảm chuyển động. */}
      {!thumbnail && (
        <div
          aria-hidden
          className="pointer-events-none sticky top-(--inv-sticky-top) z-20 mb-[calc(var(--inv-cover-h)*-1)] h-(--inv-cover-h) overflow-hidden"
        >
          <Petals palette={template.petals.palette} roses={template.petals.roses} scale={1.5} density={2} />
        </div>
      )}
      {sections.map((section) => {
        const Section = overrides[section.type] ?? defaultSections[section.type];
        return <Section key={section.id} invitation={invitation} section={section} mode={mode} />;
      })}
      {!thumbnail && premium && invitation.content.musicUrl && <LazyMusicPlayer src={invitation.content.musicUrl} />}
    </div>
  );
}
