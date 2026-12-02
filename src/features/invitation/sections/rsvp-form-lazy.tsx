"use client";

import dynamic from "next/dynamic";
import { LazyWhenVisible } from "@/components/lazy/lazy-when-visible";

function RsvpSkeleton() {
  return (
    <div aria-hidden className="grid animate-pulse gap-4">
      <div className="h-12 rounded-xl bg-inv-accent/15" />
      <div className="grid grid-cols-2 gap-3">
        <div className="h-12 rounded-xl bg-inv-accent/15" />
        <div className="h-12 rounded-xl bg-inv-accent/15" />
      </div>
      <div className="h-24 rounded-xl bg-inv-accent/15" />
      <div className="h-12 rounded-full bg-inv-primary/30" />
    </div>
  );
}

// Chunk của form + server action chỉ tải khi khách cuộn tới phần RSVP
const RsvpForm = dynamic(() => import("./rsvp-form").then((m) => m.RsvpForm), {
  ssr: false,
  loading: RsvpSkeleton,
});

export function LazyRsvpForm({ invitationId }: { invitationId: string }) {
  return (
    <LazyWhenVisible fallback={<RsvpSkeleton />}>
      <RsvpForm invitationId={invitationId} />
    </LazyWhenVisible>
  );
}
