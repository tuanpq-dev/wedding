import { ImageResponse } from "next/og";
import { getMainEvent } from "@/features/invitation/utils";
import { getTemplate, resolveTheme } from "@/features/templates/registry";
import { formatDateDots } from "@/lib/format";
import { loadOgFonts, OG_SIZE } from "@/lib/og";
import { getPublishedInvitationBySlug } from "@/server/invitations/repository";

export const alt = "Thiệp mời cưới";
export const size = OG_SIZE;
export const contentType = "image/png";

/** Ảnh xem trước khi gửi link qua Zalo/Messenger/Facebook. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const invitation = await getPublishedInvitationBySlug(slug);
  const fonts = await loadOgFonts();

  if (!invitation) {
    return new ImageResponse(<div style={{ display: "flex" }}>Thiệp cưới</div>, { ...size, fonts });
  }

  const theme = resolveTheme(getTemplate(invitation.templateId), invitation.theme);
  const main = getMainEvent(invitation);
  const { groom, bride } = invitation.content;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: theme.background,
          color: theme.primary,
          fontFamily: "Be Vietnam Pro",
          border: `24px solid ${theme.primary}`,
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 12, color: theme.accent }}>THIỆP MỜI CƯỚI</div>
        <div style={{ fontFamily: "Great Vibes", fontSize: 104, marginTop: 20, padding: "0 60px" }}>
          {`${groom.shortName} & ${bride.shortName}`}
        </div>
        {main && <div style={{ fontSize: 40, marginTop: 20, letterSpacing: 6 }}>{formatDateDots(main.startsAt)}</div>}
      </div>
    ),
    { ...size, fonts },
  );
}
