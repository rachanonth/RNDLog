# Rachanont.com

บล็อกภาษาไทยแบบ static สร้างด้วย Astro, Tailwind CSS และ Markdown/MDX ใช้ Node.js 24 กับ npm

## เริ่มเขียน

1. รัน `npm ci` ครั้งแรก แล้วเปิด `npm run dev`
2. สร้างไฟล์ `src/content/blog/my-post.md` สำหรับบทความ ชื่อไฟล์จะเป็นส่วนท้ายของ URL
3. เริ่มต้นด้วยข้อมูลต่อไปนี้ แล้วแก้วันที่ให้ตรงกับวันที่เผยแพร่

```markdown
---
title: ชื่อเรื่อง
description: สรุปหนึ่งบรรทัด
date: 2026-12-18
draft: true
---

เขียนเนื้อหาตรงนี้
```

ตั้ง `draft: false` เพื่อดูตัวอย่างในเครื่องและเผยแพร่ ตรวจทานก่อน push เพราะไฟล์ร่างใน repository สาธารณะยังอ่านได้ผ่าน GitHub วันที่ใช้สำหรับเรียงลำดับเท่านั้น ไม่มีการตั้งเวลาเผยแพร่

เก็บรูปใน `public/images/` แล้วแทรกด้วย `![คำอธิบายภาพ](/images/photo.webp)` ใช้ไฟล์ .mdx เมื่อต้องการแทรก component

## ตรวจและเผยแพร่

- `npm run check` ตรวจโค้ด
- `npm run build` สร้างเว็บใน dist รวม /feed.xml และ /sitemap-index.xml
- `npm run preview` เปิดผล build
- ก่อนเผยแพร่ ตรวจบทความตัวอย่างและข้อความแนะนำตัวใน src/pages แล้วตั้งค่า Vercel ให้ใช้ Astro, npm run build และ dist แทนการตั้งค่า Next.js เดิม

โค้ด Next.js เดิมอยู่ที่ branch [archive/nextjs](https://github.com/rachanonth/RNDLog/tree/archive/nextjs) ซึ่งเก็บเฉพาะไฟล์ใน Git ข้อมูล PostgreSQL และ Vercel Blob แยกอยู่ภายนอก

## Google AdSense

กำหนดรหัสสาธารณะของบัญชีและหน่วย Rachanont.com - Article footer ใน `src/adsense.ts` ระบบสร้าง meta tag และ `/ads.txt` จากรหัสบัญชี และวางโฆษณาหนึ่งจุดท้ายบทความ ปิดโฆษณาในโหมด dev และ Vercel Preview

ปิด Auto ads สำหรับ rachanont.com ใน AdSense เพื่อคงตำแหน่งเดียว หากต้องการพักโฆษณา ให้ตั้ง `adSlot` เป็น `undefined` แล้วเผยแพร่ใหม่
