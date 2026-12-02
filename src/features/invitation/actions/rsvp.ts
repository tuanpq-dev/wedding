"use server";

import { z } from "zod";
import { getInvitationById } from "@/server/invitations/repository";
import { saveRsvp } from "@/server/rsvp/repository";

const rsvpSchema = z.object({
  invitationId: z.string().min(1),
  name: z.string().trim().min(1, "Vui lòng nhập tên của bạn").max(80),
  attending: z.enum(["yes", "no"], { error: "Vui lòng chọn có tham dự hay không" }),
  guests: z.coerce.number().int().min(1).max(10),
  side: z.enum(["nha-trai", "nha-gai"]).optional(),
  message: z.string().trim().max(500).optional(),
});

export interface RsvpState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<keyof z.infer<typeof rsvpSchema>, string[]>>;
}

export async function submitRsvp(_prev: RsvpState, formData: FormData): Promise<RsvpState> {
  const parsed = rsvpSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      status: "error",
      message: "Vui lòng kiểm tra lại thông tin.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const invitation = await getInvitationById(parsed.data.invitationId);
  if (!invitation || invitation.status !== "published") {
    return { status: "error", message: "Thiệp chưa xuất bản hoặc không tồn tại." };
  }

  await saveRsvp({ ...parsed.data, attending: parsed.data.attending === "yes" });

  return {
    status: "success",
    message:
      parsed.data.attending === "yes"
        ? "Cảm ơn bạn! Hẹn gặp bạn tại đám cưới 💕"
        : "Cảm ơn bạn đã phản hồi. Chúng mình rất tiếc vì không gặp được bạn!",
  };
}
