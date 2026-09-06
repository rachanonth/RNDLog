# การพักเผยแพร่เว็บไซต์ — 6 กันยายน 2026

เอกสารสำหรับผู้ดูแลเท่านั้น อยู่ภายนอก src/app และ public และถูกตัดออกจาก deployment tracing ห้าม copy โฟลเดอร์นี้ไป public, static หรือ upload เป็นไฟล์ดาวน์โหลด

## สิ่งที่เก็บไว้

- src/ เป็น source เดิมทั้งหมด รวม routes, API, feed, sitemap, middleware, components, library และฟอนต์ เก็บเนื้อไฟล์เดิมโดยไม่แก้ไข
- prisma/ เก็บ seed.ts และ import-posts.ts ซึ่งมี source บทความเดิม
- next.config.ts, tsconfig.json และ tailwind.config.ts เป็น configuration ก่อนพักเว็บ
- ข้อมูลบทความจริงอยู่ PostgreSQL ผ่าน Prisma และภาพอัปโหลดอยู่ Vercel Blob ไม่ได้ลบหรือแก้ฐานข้อมูลหรือบริการภายนอก ไม่ได้ export ฐานข้อมูลมาเป็นไฟล์สาธารณะ
- ไม่พบ public/, static/, service worker หรือ offline-cache registration ใน source เดิม

## เปิดเว็บเดิมกลับมา

1. เก็บ src/ ของ landing ปัจจุบันไว้นอก routing แล้ว copy suspended-site/src/ กลับเป็น src/ ที่ root (แทนที่ทั้งโฟลเดอร์ ไม่ merge route เก่าใหม่)
2. Copy suspended-site/prisma/seed.ts และ import-posts.ts กลับไป prisma/ และคืน next.config.ts, tsconfig.json จากโฟลเดอร์นี้ ส่วน tailwind.config.ts เดิมยังไม่เปลี่ยน
3. ตรวจ credentials ของ PostgreSQL, authentication และ Blob ตามระบบเดิม ห้ามรัน seed/import หรือ migration เพียงเพื่อเปิดเว็บกลับ เพราะข้อมูลเดิมยังอยู่และ script อาจเขียนทับข้อมูล
4. Build ใหม่โดยไม่ reuse .next เก่า รัน npm run build และ npx tsc --noEmit จากนั้นตรวจ routes, metadata, indexing, feed, sitemap และระบบ admin ก่อน deploy ผ่าน hosting เดิม
5. ทบทวนก่อนคืน Analytics และ API upload/blobs: source เดิมของสอง API ไม่มี authentication ภายใน handler และ middleware เดิมครอบคลุมเฉพาะ /admin ไม่ได้ครอบคลุม /api

ไม่มีการเปลี่ยน package.json, lockfile, schema หรือ Git history คำสั่ง db:seed เดิมจะยังใช้ไม่ได้ระหว่างพักเว็บจนคืนไฟล์ตามขั้นตอนข้างต้น

## ผลตรวจ

- npm run build: ผ่านด้วย Next.js 15.5.13 / App Router และ Prisma generate; ใช้ SWC WASM fallback เพราะ native compiler ในเครื่องไม่มี มีคำเตือน Browserslist data เก่า
- npx tsc --noEmit และ git diff --check: ผ่าน
- npm run lint: เรียกแล้วเปิด interactive setup เพราะไม่มี ESLint configuration จึงยกเลิก ไม่เพิ่ม framework หรือเปลี่ยน dependencies
- Clean build: ย้าย .next เก่าไป /private/tmp/rachanont-next-before-landing-20260906 ซึ่งอยู่นอก repository และนอก public build ก่อน build ใหม่ สำเนานี้เป็น cache ชั่วคราว ไม่ใช่แหล่งสำหรับคืน source
- Build routes เหลือ /, /_not-found และ /robots.txt เท่านั้น ไม่มี middleware หรือ server actions ของเว็บเดิม
- ตรวจด้วย npm run start -- --port 3100 (production runtime ไม่ใช่ next dev): / และ /robots.txt = 200
- 404: /blog, /projects, /uses, /tags, /categories, /archives, /admin, /admin/login, /api/blobs, /api/upload, /feed.xml, /rss.xml, /atom.xml, /feed.json, /search.json, /api/search, /sitemap.xml และบทความ 18 slug ที่พบใน source import รวม soapnote, medicalfoods, bulletjournalth, hello-world ทั้งหมดมีลิงก์กลับหน้าแรก ไม่มี redirect ไปหน้าแรก
- ตรวจเส้นทาง source/archive, source import, downloads/backup.zip, sw.js และ service-worker.js: 404
- ตรวจ metadata ใน HTTP HTML: title/description ใหม่, noindex, follow, canonical https://rachanont.com; ไม่มี structured data หรือ OG/Twitter image เดิม
- สแกน .next ทั้งหมดรวม HTML, RSC, JavaScript, server files และ cache ด้วย slug บทความและข้อความเดิมที่ระบุ ไม่พบสิ่งที่ค้นหา และทุก .nft.json ไม่มี suspended-site
- ไม่มี public/static assets เดิมใน repository; Next image optimizer ถูกปิดรับ remote/local images ผ่าน patterns ว่าง
- ตรวจ browser desktop 1440×900 และ mobile 375×812: มีเพียงสามข้อความ ภาษาไทยอ่านได้ ไม่มี horizontal overflow; ตรวจหน้า 404 และกดกลับหน้าแรกสำเร็จ
- Script URLs บน landing มีเฉพาะ /_next/static ของเว็บเดียวกัน และไฟล์ JS/CSS ที่อ้างอิงตอบ 200; ไม่มี Analytics หรือ tracking component ถูก import

## ขอบเขต hosting และ cache

Repository ใช้ Next build/start ตามเดิม มี Vercel SDK และ Blob configuration แต่ไม่มี vercel.json, netlify.toml, .openai/hosting.json หรือ deployment workflow ที่บอก dashboard configuration จึงคงระบบเดิม ไม่เพิ่ม SPA fallback rewrite และไม่แก้ host www/non-www

หลัง deploy ต้องตรวจบน https://rachanont.com อีกครั้งว่า / ตอบ 200, URL เดิมและ feed/API ตอบ 404 จริง, robots อนุญาต crawl, ไม่มี sitemap เก่า และ CDN/dashboard ไม่มี rewrite หรือ cached response เก่าที่ override Next routes ตรวจ system endpoints ที่ hosting ดูแลแยกต่างหากด้วย ไม่มี middleware ปิดกั้น /_next หรือ hosting endpoints ในการแก้ครั้งนี้

การแก้ repository ไม่ปิด public URL ของ Vercel Blob, Dropbox หรือบริการภายนอกที่เคยถูกเผยแพร่ และไม่ปิด deployment URL ของเวอร์ชันเก่า หากต้องพักไฟล์เหล่านั้นด้วย ต้องสำรองต้นฉบับในพื้นที่ private และจัดการสิทธิ์/การเผยแพร่ที่บริการนั้นแยกต่างหาก โดยยังไม่ได้ดำเนินการในงานนี้

ไม่พบ service worker ใน source จึงไม่เพิ่ม cleanup script โดยไม่มี registration ที่ทราบ การ deploy ใหม่ไม่สามารถล้าง browser cache ของผู้ที่ยังไม่กลับมาเยี่ยมชม หน้าเก่าที่เปิดค้าง offline copies, search results, cached copies หรือสำเนาภายนอกได้ทันที หาก production เคยมี service worker จาก deployment รุ่นอื่น ต้องตรวจ script URL และ scope จริงแล้วจัดการการอัปเดตแยกต่างหาก

ยังไม่ได้ commit, push หรือ deploy
