"use client";

import type { Person } from "@/features/invitation/types";
import type { PanelProps } from "../types";
import { Card, Field, inputCls } from "../ui";

function PersonFields({ title, person, onChange }: { title: string; person: Person; onChange: (patch: Partial<Person>) => void }) {
  return (
    <Card title={title}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Họ và tên">
          <input className={inputCls} value={person.fullName} onChange={(e) => onChange({ fullName: e.target.value })} required />
        </Field>
        <Field label="Tên gọi trên bìa" hint="Ví dụ: Minh Tuấn">
          <input className={inputCls} value={person.shortName} onChange={(e) => onChange({ shortName: e.target.value })} required />
        </Field>
        <Field label="Bố">
          <input className={inputCls} value={person.father ?? ""} onChange={(e) => onChange({ father: e.target.value || undefined })} />
        </Field>
        <Field label="Mẹ">
          <input className={inputCls} value={person.mother ?? ""} onChange={(e) => onChange({ mother: e.target.value || undefined })} />
        </Field>
      </div>
      <Field label="Địa chỉ tư gia">
        <input className={inputCls} value={person.address ?? ""} onChange={(e) => onChange({ address: e.target.value || undefined })} />
      </Field>
      <Field label="Giới thiệu ngắn">
        <textarea className={inputCls} rows={2} value={person.bio ?? ""} onChange={(e) => onChange({ bio: e.target.value || undefined })} />
      </Field>
    </Card>
  );
}

export function InfoPanel({ draft, update }: PanelProps) {
  const setPerson = (who: "groom" | "bride") => (patch: Partial<Person>) =>
    update((d) => ({ ...d, content: { ...d.content, [who]: { ...d.content[who], ...patch } } }));

  return (
    <div className="grid gap-5">
      <PersonFields title="Chú rể & nhà trai" person={draft.content.groom} onChange={setPerson("groom")} />
      <PersonFields title="Cô dâu & nhà gái" person={draft.content.bride} onChange={setPerson("bride")} />
      <Card title="Lời mời">
        <Field label="Câu trích dẫn (không bắt buộc)">
          <input
            className={inputCls}
            value={draft.content.quote ?? ""}
            onChange={(e) => update((d) => ({ ...d, content: { ...d.content, quote: e.target.value || undefined } }))}
          />
        </Field>
        <Field label="Lời mời" hint="Xuống dòng sẽ được giữ nguyên trên thiệp.">
          <textarea
            className={inputCls}
            rows={4}
            value={draft.content.message}
            onChange={(e) => update((d) => ({ ...d, content: { ...d.content, message: e.target.value } }))}
          />
        </Field>
      </Card>
    </div>
  );
}
