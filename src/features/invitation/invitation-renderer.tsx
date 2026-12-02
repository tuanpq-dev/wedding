import { getTemplate, resolveTheme } from "@/features/templates/registry";
import { templateSectionOverrides } from "@/features/templates/overrides";
import { cn } from "@/lib/utils";
import { LazyMusicPlayer } from "./components/music-player-lazy";
import { INVITATION_FONTS } from "./fonts";
import { defaultSections } from "./sections/registry";
import type { Invitation } from "./types";

/**
 * Render một thiệp từ dữ liệu JSON: template → theme (CSS variables) → danh sách section.
 * Dùng chung cho trang thiệp công khai, trang xem thử template và live preview trong editor.
 */
export function InvitationRenderer({ invitation, className }: { invitation: Invitation; className?: string }) {
  const template = getTemplate(invitation.templateId);
  const theme = resolveTheme(template, invitation.theme);
  const overrides = templateSectionOverrides[template.id] ?? {};

  const fonts = [theme.headingFont, theme.bodyFont, theme.scriptFont].map((k) => INVITATION_FONTS[k]);

  const style = {
    "--inv-primary": theme.primary,
    "--inv-accent": theme.accent,
    "--inv-bg": theme.background,
    "--inv-fg": theme.foreground,
    "--inv-font-heading": `var(${INVITATION_FONTS[theme.headingFont].cssVar})`,
    "--inv-font-body": `var(${INVITATION_FONTS[theme.bodyFont].cssVar})`,
    "--inv-font-script": `var(${INVITATION_FONTS[theme.scriptFont].cssVar})`,
  } as React.CSSProperties;

  return (
    <div
      data-template={template.id}
      style={style}
      className={cn(...fonts.map((f) => f.className), "@container bg-inv-bg font-inv-body text-inv-fg", className)}
    >
      {invitation.sections
        .filter((s) => s.enabled)
        .map((section) => {
          const Section = overrides[section.type] ?? defaultSections[section.type];
          return <Section key={section.id} invitation={invitation} section={section} />;
        })}
      {invitation.content.musicUrl && <LazyMusicPlayer src={invitation.content.musicUrl} />}
    </div>
  );
}
