import "server-only";

export interface RsvpInput {
  invitationId: string;
  name: string;
  attending: boolean;
  guests: number;
  side?: "nha-trai" | "nha-gai";
  message?: string;
}

// TODO(db): thay bằng bảng rsvps trong database
const store: (RsvpInput & { createdAt: string })[] = [];

export async function saveRsvp(input: RsvpInput) {
  store.push({ ...input, createdAt: new Date().toISOString() });
}

export async function listRsvps(invitationId: string) {
  return store.filter((r) => r.invitationId === invitationId);
}
