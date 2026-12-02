<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Dự án: Thiệp Cưới Online (SaaS tạo thiệp cưới)

> File này là **bản đồ dự án**. Đọc nó trước, chỉ mở file nguồn cụ thể khi cần sửa. Cập nhật file này khi thêm/đổi kiến trúc.

## Sản phẩm
- SaaS cho nhiều người dùng, thị trường Việt Nam. Mô hình **freemium, trả một lần cho mỗi thiệp** (không thuê bao).
  - Free: mẫu cơ bản, có watermark (`FooterSection` khi `plan === "free"`).
  - Premium (~199k/thiệp): mẫu cao cấp, bỏ logo, QR mừng cưới, quản lý khách... Thanh toán dự kiến: **PayOS (VietQR)**.
- Hướng sản phẩm **B: template có sẵn + tuỳ biến** (màu, font, nhạc, bật/tắt và sắp xếp section). Không làm kéo thả tự do.
- UI/URL/nội dung bằng **tiếng Việt**; slug URL không dấu (`/mau-thiep`, `/bang-gia`, `/thiep/[slug]`).

## Stack
Next.js 16.4 (App Router, Turbopack, **cacheComponents + partialPrefetching**), React 19.3, TypeScript strict, Tailwind CSS v4, zod v4, `server-only`.
Chưa có: DB (dự kiến Supabase/Postgres), auth, upload ảnh, thanh toán. Đang dùng dữ liệu giả lập trong `src/server/**/`.

Lệnh: `npm run dev` · `npm run build` · `npm run lint` · `npx tsc --noEmit` (chạy `npx next typegen` trước nếu thêm route mới).

## Cấu trúc thư mục
```
assets/fonts/                 TTF có dấu tiếng Việt cho ImageResponse (OG image)
src/
  app/                        CHỈ routing: page/layout/metadata; logic để ở features/ hoặc server/
    layout.tsx                ★ APP SHELL: <html lang="vi">, font, metadata gốc + SiteHeader / <main> (outlet) / SiteFooter.
                              Header/footer chỉ nằm ở đây → không re-render khi chuyển trang. Trang con KHÔNG render <main>.
    globals.css               Tailwind v4 + token thiệp (bg-inv-bg, text-inv-primary, font-inv-heading/body/script...)
    robots.ts sitemap.ts manifest.ts opengraph-image.tsx not-found.tsx error.tsx
    (marketing)/              Trang SEO công khai (không có layout riêng): / , /mau-thiep , /mau-thiep/[templateId] , /bang-gia
    (app)/                    Khu quản lý; layout.tsx chỉ set noindex + nền: /dashboard , /dashboard/thiep/[id] (khung editor)
    thiep/[slug]/             Trang thiệp công khai + opengraph-image.tsx động (noindex)
  components/
    ui/                       Container, ButtonLink (primitive dùng chung)
    brand/logo.tsx            Logo + LogoMark (SVG phong thư + tim). Đồng bộ với src/app/icon.svg, src/app/apple-icon.tsx
    layout/                   SiteHeader (server, tĩnh, grid 3 cột: logo | nav giữa | CTA), main-nav.tsx (client: DesktopNav, MobileMenu), SiteFooter
    seo/json-ld.tsx           <JsonLd data={...}/> (đã escape "<")
  config/site.ts              siteConfig (tên, URL từ NEXT_PUBLIC_SITE_URL, keywords) + mainNav
  lib/
    seo.ts                    createMetadata({title, description, path, noIndex}) → luôn dùng cho page metadata
    format.ts                 formatDate/Time/Weekday/DateDots (vi-VN, Asia/Ho_Chi_Minh)
    og.ts                     loadOgFonts(), OG_SIZE
    utils.ts                  cn()
  features/
    invitation/               Domain thiệp
      types.ts                ★ Mô hình dữ liệu: Invitation, InvitationContent, SectionConfig, InvitationTheme, FontKey...
      invitation-renderer.tsx ★ <InvitationRenderer invitation/>: template → theme CSS vars → render section đang bật
      fonts.ts                next/font cho thiệp (preload:false), map FontKey → {className, cssVar}
      utils.ts                coupleNames, getMainEvent, googleMapsUrl, vietQrUrl, EVENT_KIND_LABEL
      sections/               Mỗi file = 1 section. registry.ts: defaultSections + SECTION_LABEL
      components/             section-title (SectionTitle/SectionShell), guest-greeting (client), music-player (client)
      actions/rsvp.ts         Server action submitRsvp (zod validate)
    templates/
      types.ts                TemplateDefinition {id,name,description,tier,tags,theme,defaultSections}
      registry.ts             TEMPLATES, findTemplate, getTemplate, resolveTheme (chỉ metadata, nhẹ)
      overrides.ts            templateId → component section thay thế (vd. classic-red ghi đè cover)
      demo.ts                 DEMO_CONTENT + buildDemoInvitation(templateId) cho trang xem thử
      <template-id>/meta.ts   (+ component override nếu có)
    marketing/                TemplateCard, FAQ (dùng cho landing + JSON-LD FAQPage)
  server/                     Tầng dữ liệu (import "server-only")
    invitations/repository.ts getPublishedInvitationBySlug ("use cache" + cacheTag invitationTag(slug)),
                              getPrerenderSlugs, getInvitationById, listInvitationsByOwner
    invitations/mock-data.ts  MOCK_INVITATIONS (thiệp demo slug "minh-tuan-thu-ha", id "inv_01")
    rsvp/repository.ts        saveRsvp/listRsvps (in-memory, TODO DB)
```

## Kiến trúc thiệp (quan trọng)
- **Thiệp = template + theme override + sections[] + content**, lưu dạng JSON (dự kiến cột jsonb).
- Section types: `cover, invitation, couple, countdown, events, gallery, gift, rsvp, footer` (`SECTION_TYPES` trong types.ts).
- Theme áp qua CSS variables `--inv-primary/accent/bg/fg`, `--inv-font-heading/body/script` → dùng class Tailwind `*-inv-*`. Section KHÔNG hardcode màu/font.
- Section trả `null` khi thiếu dữ liệu (gallery rỗng, không có giftAccounts...).
- **Thêm section mới**: thêm type vào `SECTION_TYPES` → tạo `features/invitation/sections/<x>.tsx` (props `SectionProps`) → đăng ký ở `sections/registry.ts` (defaultSections + SECTION_LABEL).
- **Template hiện có (6)**: classic-red (free, Song Hỷ), vintage-sage (free, khung vòm + bạch đàn), blush-floral (premium, vòng hoa + hoa rơi), royal-navy (premium, Art Deco + monogram), lotus-pink (premium, hoa sen), minimal-white (premium, dùng bìa mặc định).
- **Thêm template mới**:
  1. `features/templates/<id>/meta.ts`: `TemplateDefinition` (theme, tier, tags, `ornament`: "line" | "flourish" | "sprig", `featured?` để lên trang chủ, defaultSections).
  2. (Khuyến nghị) `features/templates/<id>/cover.tsx`: bìa riêng, nhận `{ invitation, mode }`; dùng helpers trong `features/invitation/components/cover-parts.tsx`: `COVER_HEIGHT` (class chiều cao), `<CoverHeading mode>` (h1 chỉ khi mode="page"), `<CoverGreeting mode>` (ẩn ở thumbnail), `initialOf()` (monogram). Kích thước dùng `cqi` + clamp để co giãn theo khung.
  3. Đăng ký ở `registry.ts` (TEMPLATES) và `overrides.ts`. Trang `/mau-thiep/<id>`, sitemap, thumbnail tự cập nhật.
  4. Kiểm tra: thumbnail (/mau-thiep), khung xem trước (/mau-thiep/<id>), 280px.
- **RenderMode** (`<InvitationRenderer mode>`): "page" (trang thiệp thật), "embedded" (khung xem trước/editor: không h1, bìa cao `--inv-embed-h` = 78svh khớp khung), "thumbnail" (chỉ render bìa, cao 100% khung, không hoa rơi/nhạc/lời mời). `TemplateCard` dùng thumbnail = bìa thật → không vẽ tay ảnh mẫu.
- **Hoa rơi toàn thiệp**: mỗi template khai báo `petals: { palette: "rose" | "gold" | "blossom" | "lotus", roses }` trong meta. Renderer đặt 1 lớp `sticky` (cao = `--inv-cover-h`, margin âm, pointer-events-none, z-20) chứa `<Petals scale={1.5} density={2}>` → hoa rơi theo khung nhìn suốt khi cuộn (trang thật dính dưới header, khung xem trước dính đỉnh khung). Không bật ở thumbnail; tắt khi prefers-reduced-motion. Cover KHÔNG tự thêm Petals nữa.
- Hoa văn tiêu đề section: `TitleOrnament` render cả 3 kiểu, CSS chọn theo `data-ornament` trên root thiệp (`group/inv`).

## Design system (phong cách thiệp cưới sang trọng)
- Font (src/lib/fonts.ts, nạp ở root): `font-display` = Playfair Display (tiêu đề), `font-script` = Great Vibes (điểm nhấn viết tay), `font-sans` = Be Vietnam Pro (nội dung). Đều có subset vietnamese. Thiệp tái sử dụng cùng instance.
- Màu (globals.css @theme): `ivory` (nền body), `blush-50/100/200` (nền section xen kẽ), `gold-200…700` (viền, hoa văn), `rose-*` (màu chính, CTA).
- Trang trí thuần SVG/CSS, không dùng ảnh: `components/decor/` — `Flourish` (đường hoa văn + tim), `FloralCorner` (cành hoa góc; xoay bằng -scale-x-100 / rotate-180), `icons.tsx` (icon nét mảnh), `Rose` (bông hồng SVG).
- Hiệu ứng động (keyframes trong globals.css, chỉ transform/opacity):
  - `<Petals distance?>`: hoa hồng + cánh hoa rơi đung đưa (.faller > .sway). Đặt trong vùng `relative overflow-hidden`; `distance` ≈ chiều cao vùng (mặc định 110vh). Một số phần tử ẩn trên mobile.
  - `<Sparkles tone="gold|white|rose" items?>`: sao 4 cánh lấp lánh (.sparkle). `SPARKLE_CLUSTER` để rắc quanh 1 chữ/phần tử (cha cần `relative`).
  - Tất cả tự tắt/đứng yên khi `prefers-reduced-motion`. Đang dùng ở: hero, dải trích dẫn, CTA, mẫu thiệp (hover), footer, /mau-thiep, /bang-gia, 404.
- `components/ui/section-heading.tsx`: tiêu đề chuẩn (eyebrow script + title display + Flourish). Dùng cho mọi section/trang marketing.
- `ButtonLink` variants: primary (gradient rose), outline (viền vàng), ghost.
- Logo: CHỈ biểu tượng (không chữ), tên thương hiệu nằm trong aria-label.
- Lưu ý: `cn()` không merge class Tailwind → không override max-w của `Container` bằng className; bọc thêm div.

## Responsive
- Kiểm tra ở: 280 (Galaxy Z Fold gập), 320, 360, 390, 540 (Surface Duo 1 màn), 673/884 (Z Fold mở), 768/1024 (tablet), 1280/1440 (laptop), 740×360 (điện thoại xoay ngang).
- Variant tuỳ chỉnh (globals.css): `short:` = màn ngang thấp (landscape, cao ≤500px); `spanning:` = trải qua 2 màn hình (horizontal-viewport-segments: 2), dùng `spanning:grid-cols-2 spanning:gap-x-(--hinge)` để né bản lề. `--hinge` = bề rộng bản lề (0 khi không trải).
- Màn <360px: `--header-h` giảm còn 4rem; tiêu đề hero dùng cỡ riêng (`text-[2rem] min-[360px]:text-4xl`); nút CTA xếp dọc dưới 400px.
- **Thiệp dùng container query, KHÔNG dùng breakpoint viewport**: root InvitationRenderer có `@container`; trong `features/invitation/**` và `features/templates/**` dùng `@xs: @md: @xl:` và đơn vị `cqi` (vd. `text-[clamp(2.6rem,15cqi,6rem)]`). Nhờ vậy thiệp hiển thị đúng cả trong khung xem trước 420px lẫn toàn màn hình.
- Thanh cuộn: khung xem trước điện thoại dùng utility `no-scrollbar` (+ overscroll-contain); trang thiệp thật ẩn thanh cuộn trình duyệt qua `html:has([data-inv-mode="page"])` trong globals.css. Vẫn cuộn bình thường.
- Grid item chứa chữ/số lớn: thêm `min-w-0`; khối có `overflow-hidden` sẽ che mất phần tràn → kiểm tra bằng ảnh chụp, đừng chỉ dựa vào scrollWidth.

## Layout
- Một app shell duy nhất ở `src/app/layout.tsx`: header sticky + `<main id="noi-dung">` + footer. Áp dụng cho MỌI route kể cả trang thiệp, dashboard.
- Chiều cao header là CSS var `--header-h` (globals.css, 4rem). Phần full màn hình dùng `min-h-[calc(100svh-var(--header-h))]` (bìa thiệp). `scroll-padding-top` đã tính header.
- Header phải giữ tĩnh để root layout prerender được: thứ gì phụ thuộc request (pathname, sau này session/avatar) đặt trong `<Suspense>` với fallback tĩnh.
- Chống nháy khi chuyển trang: `scrollbar-gutter: stable` (giữ chỗ thanh cuộn); link active chỉ đổi màu/nền, KHÔNG đổi font-weight; fallback Suspense của nav có cùng kích thước.
- Thêm link điều hướng: sửa `mainNav` trong `src/config/site.ts` (dùng chung cho header + footer).

## Phân quyền & gói (Premium)
- `features/billing/entitlements.ts`: nguồn sự thật duy nhất — `getEntitlements(viewer, invitation?)`, `canUseTemplate()`, `PREMIUM_SECTIONS` (hiện: gift), `PREMIUM_FEATURES`. Không tự kiểm tra `plan === ...` rải rác.
- Vai trò: `user` | `admin`. **Admin = toàn quyền Premium**; thiệp của admin luôn có gói hiệu lực "premium" (`withEffectivePlan` trong repository).
- Chưa có đăng nhập: `server/auth/session.ts → getViewer()` trả tài khoản demo; vai trò theo env `DEMO_USER_ROLE` (mặc định `admin`; đặt `user` để xem trải nghiệm gói miễn phí). TODO(auth): đọc cookies → gọi trong <Suspense>.
- Renderer tự ẩn section Premium + nhạc nền với thiệp free; watermark ở FooterSection khi plan = free.
- Mẫu Premium hiện 🔒 trong editor nếu không có quyền (vẫn chỉnh & xem trước được; chặn khi xuất bản — TODO).

## Trình chỉnh sửa (`features/editor/`)
- Route `/dashboard/thiep/[id]` (server: tải thiệp + quyền) → `EditorLoader` (dynamic, ssr:false) → `InvitationEditor` (client). `?template=<id>` chọn sẵn mẫu.
- **Lưu cục bộ**: `storage.ts` (localStorage, key `thiepcuoi:draft:v1:<id>`, có version + kiểm tra shape). Tự lưu debounce 500ms, hiển thị trạng thái. "Khôi phục bản gốc" xoá nháp. Khi có DB: chỉ thay load/save/clear trong storage.ts (hoặc thêm server action), giao diện giữ nguyên.
- State: 1 object `Invitation` (draft); mọi thay đổi qua `update(fn)` thuần (không mutate). Xem trước dùng `useDeferredValue` để gõ không giật.
- Panels (`panels/`): design (mẫu, màu, font, nhạc), info (2 bên gia đình, lời mời), events (thêm/xoá/sửa; ngày giờ `toLocalInput/fromLocalInput` giờ VN +07:00), sections (bật/tắt, ↑↓; cover/footer cố định), gift (ngân hàng theo BIN Napas trong `options.ts`, tên TK tự IN HOA không dấu).
- `/dashboard/thiep/[id]/xem-truoc`: xem bản nháp toàn màn hình (mode "page") như khách thấy. Thiệp công khai `/thiep/...` KHÔNG đọc bản nháp.
- InvitationRenderer dùng được trong client component (không có import server-only) — giữ nguyên điều này.
- Chưa có: upload ảnh (bìa, album, ảnh cô dâu chú rể), kéo-thả sắp xếp, xuất bản, undo/redo.

## Quy ước SEO / Performance
- Mọi page dùng `createMetadata({ path })` để có canonical + OG đầy đủ. Landing có JSON-LD WebSite + FAQPage.
- Trang thiệp `/thiep/*` và `/dashboard`: **noindex** (riêng tư) nhưng KHÔNG chặn trong robots.txt để Zalo/Facebook đọc được OG. Sitemap chỉ chứa trang marketing + mẫu thiệp.
- Cache Components: dữ liệu công khai đọc qua hàm `"use cache"` + `cacheTag`; khi sửa thiệp gọi `updateTag(invitationTag(slug))` trong server action.
- Route động phải có `generateStaticParams` trả **≥1 phần tử**, hoặc await params bên trong `<Suspense>` (xem `dashboard/thiep/[id]`).
- Dữ liệu theo request (cookies/session, searchParams) phải nằm trong `<Suspense>`. Tên khách `?to=` đọc ở **client** (`GuestGreeting`) để HTML thiệp dùng chung, cache CDN được.
- Server Components mặc định; chỉ dùng `"use client"` cho phần tương tác nhỏ (countdown, RSVP form, music, greeting).
- **Lazy load**: client component nặng/nằm dưới màn hình đầu → bọc trong wrapper `"use client"` dùng `next/dynamic` (Server Component gọi dynamic() KHÔNG tách chunk). Mẫu: `sections/rsvp-form-lazy.tsx` (dynamic ssr:false + `<LazyWhenVisible>` từ `components/lazy/` → chỉ tải JS khi cuộn tới), `components/music-player-lazy.tsx`.
- `SectionShell` có `content-visibility:auto` → trình duyệt bỏ qua render section ngoài màn hình.
- `loading.tsx` (skeleton) có ở `thiep/[slug]`, `dashboard`, `dashboard/thiep/[id]`. Trang marketing prerender tĩnh nên không cần.
- `next/image`: dùng `preload` (không dùng `priority`, đã deprecated ở Next 16) cho ảnh LCP; ảnh khác lazy. Nhạc `preload="none"`. Bản đồ là link Google Maps (không nhúng iframe).
- Font qua `next/font/google` với subset `vietnamese`; font thiệp `preload:false`.
- Không đọc `Date.now()`/random trong Server Component (làm route thành dynamic) — countdown dùng `useSyncExternalStore` ở client.

## Trạng thái & việc tiếp theo
- [x] Khung dự án, 2 template (classic-red: free, minimal-white: premium), trang thiệp công khai + OG động, RSVP (lưu in-memory), landing/mẫu thiệp/bảng giá, robots/sitemap/manifest.
- [ ] DB (Supabase) thay `src/server/**` mock — giữ nguyên chữ ký hàm repository.
- [ ] Auth (Google/SĐT) → ownerId từ session trong dashboard.
- [ ] Editor thật: form nội dung, theme picker, bật/tắt + kéo thả section, live preview bằng InvitationRenderer, server action lưu + updateTag.
- [ ] Upload & nén ảnh (thêm domain vào `images.remotePatterns`), sổ lưu bút, quản lý khách/link cá nhân, lịch âm (lunarDate), thanh toán PayOS, trang admin.
