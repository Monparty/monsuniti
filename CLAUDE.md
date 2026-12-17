# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## โปรเจคนี้คืออะไร

Portfolio ส่วนตัวของ Suniti "Mon" Sukontaprapun เป็นเว็บหน้าเดียว ธีม 8-bit ด้วย NES.css + Tailwind CSS v4
ใช้ Next.js 15 (App Router), React 19, JavaScript ล้วน (ไม่มี TypeScript), deploy บน Vercel มีสองภาษา (อังกฤษ/ไทย)

เจ้าของโปรเจคต้องการโค้ดที่ตาม best practice **แต่อ่านง่ายที่สุด**: ไม่สร้าง abstraction เกินจำเป็น
ให้แต่ละ component อ่านจากบนลงล่างจบในไฟล์เดียว และ animation ใส่แต่พอดี ไม่เยอะ

## Commands

- `npm run dev`: dev server ที่ http://localhost:3000
- `npm run build`: production build ใช้เป็นตัวเช็กหลักว่าโค้ดไม่พัง เพราะโปรเจคนี้ไม่มี test และยังไม่ได้ตั้งค่า ESLint
  (`npm run lint` จะถามให้ตั้งค่า ESLint ก่อน)
- `npm run start`: รัน production build
- warning "multiple lockfiles" ตอน dev/build มาจาก `package-lock.json` ในโฟลเดอร์แม่ (`../`) ไม่กระทบการทำงาน
- อย่ารัน `npm run build` ระหว่างที่ `npm run dev` ยังรันอยู่ เพราะทั้งสองใช้โฟลเดอร์ `.next` ร่วมกัน dev server จะพังและตอบ 500
- บน Windows ถ้าเปิด dev server จาก path ที่ drive เป็นตัวเล็ก (`c:\...`) อาจเจอ error "Could not find the module ... in the React Client Manifest"
  ให้เปิดจาก `C:\...` แทน

## Architecture

### ข้อมูลทั้งหมดอยู่ใน `src/data/content.json` ไฟล์เดียว

- ข้อความ ลิงก์ และ path รูปทุกจุดอยู่ที่นี่ component ไม่มีเนื้อหา hard-code
  (ยกเว้น label `Tech:` และปุ่ม `x` ที่เหมือนกันทุกภาษา)
- กฎของไฟล์นี้: field ที่ต้องแปลเป็น `{ "en": "...", "th": "..." }` ส่วนชื่อเฉพาะ URL และ path เป็น string ธรรมดา
  รายการ เช่น `features` และ `details` เป็น array ของ `{ en, th }` คู่กันทีละข้อ
- component อ่านค่าด้วย `field[lang]` ตรง ๆ ไม่มี helper แปลภาษา
- รูปเป็น string path ใต้ `public/` (เช่น `"/images/reactLogo.png"`) จึงต้องใส่ `width`/`height` ให้ `next/image` เอง
- ข้อความภาษาไทยใช้ปี พ.ศ.

### สองภาษาด้วยการแยก URL (`/en`, `/th`)

- `src/app/[lang]/layout.jsx` เป็น root layout: `generateStaticParams` สร้างหน้าจาก `content.languages`,
  `dynamicParams = false` (ภาษาอื่นได้ 404), ตั้ง `<html lang>` และ `generateMetadata` ตามภาษา
- `next.config.mjs` redirect `/` ไป `/en`
- `src/app/[lang]/page.jsx` รับ `lang` จาก `params` (Next 15: `params` เป็น Promise ต้อง `await`)
  แล้วส่ง `lang` เป็น prop ให้ทุก section
- `LanguageSwitcher` เป็น `<Link scroll={false}>` ไปอีกภาษา เป็น soft navigation ไม่โหลดหน้าใหม่
  และเขียนไว้แบบสมมติว่ามีแค่ 2 ภาษา

### Server vs client components

section ที่ไม่มี state หรือ animation เป็น server component (About, ProfileEducation/InfoList, WorkExperience)
ตัวที่มี `"use client"` คือ Hero, TechStack, Projects, ProjectPopup, Contact, Reveal, SmoothScroll

### Animation: GSAP + Lenis

- import `gsap` / `ScrollTrigger` / `useGSAP` จาก `@/lib/gsap` เสมอ ไม่ import จาก `"gsap"` ตรง ๆ
  เพราะไฟล์นั้นเป็นที่ register plugin (ScrollTrigger, TextPlugin, useGSAP) และมี `prefersReducedMotion()`
- pattern ที่ใช้: `useGSAP(fn, { scope: ref })` แล้วอ้าง element ด้วย class เช่น `.hero-frame`
  animation ที่เกิดจาก event handler ต้องห่อด้วย `contextSafe`
- ทุก animation ขึ้นต้นด้วย `if (prefersReducedMotion()) return;`
- ใช้ ease `steps(n)` เพื่อให้ได้ฟีล 8-bit
- Lenis (smooth scroll) ถูกขับด้วย `gsap.ticker` (`autoRaf: false`) ใน `SmoothScroll.jsx` เพื่อให้ sync กับ ScrollTrigger
- `Reveal` ห่อ section ใน `page.jsx` และใช้ `clearProps: "all"` หลังเล่นจบ **ห้ามเอาออก**:
  ถ้ามี `transform` ค้างอยู่บน element แม่ ลูกที่เป็น `position: fixed` จะถูกวางตำแหน่งผิดและติด z-index
- การล็อก scroll ใช้ `useLenis()` แล้วเรียก `lenis.stop()` / `lenis.start()` (Lenis ไม่สน `body.style.overflow`)
  ส่วนที่ต้อง scroll เองได้ตอน Lenis หยุด ให้ใส่ attribute `data-lenis-prevent`
- `ProjectPopup` render ผ่าน `createPortal(..., document.body)` และกด Esc ปิดได้ (ถ้าเปิดภาพขยายอยู่จะปิดภาพก่อน)

### CSS: ข้อควรระวัง

- **nes.css ไม่อยู่ใน CSS layer จึงชนะ Tailwind utility ที่อยู่ใน `@layer` เสมอ** เช่น
  `section, main, article { display: block }` ชนะ `flex`/`grid` และ `.nes-btn`/`.nes-balloon { position: relative }`
  ชนะ `fixed`/`absolute` ถ้าต้องการให้ utility ชนะ ต้องเติม `!` แบบ Tailwind v4 เช่น `flex!`, `mb-0!`
- ลำดับ import ใน layout คือ nes.css → lenis.css → `globals.css` (ของเราไว้ท้ายสุดเพื่อให้ชนะ library)
- `.title` ของ `nes-container` จัดสไตล์ด้วย class ไม่ใช่ tag จึงใช้กับ h1/h2/h3 ได้
  ลำดับ heading คือ h1 = คำทักทายใน Hero, h2 = title ของแต่ละ section, h3 = หัวข้อย่อย
- ฟอนต์: Press Start 2P (ไม่มีตัวอักษรไทย) และใช้ Chakra Petch (subset thai) เป็น fallback ของตัวไทย
  `font-size-adjust: cap-height from-font` ใน `globals.css` ช่วยขยายตัวไทยให้สูงเท่าตัว pixel
- กล่องข้อความ "Copied!" ใน Contact จะบังหัวข้อ section แวบหนึ่ง ซึ่งเป็นแบบที่ตั้งใจไว้

### Mobile: จุดที่เคยล้นจอ (ทดสอบที่ความกว้าง 320, 360 และ 375px)

- ในฟอนต์ pixel ขนาด 16px คำยาวอย่าง "maintainability." กว้าง 256px ซึ่งกว้างกว่าพื้นที่ข้อความบนมือถือ
  `globals.css` จึงตั้ง `overflow-wrap: anywhere` ให้ `p` และ `li` และเปิดการตัดคำด้วยขีด (`hyphens: auto`) เฉพาะจอที่แคบกว่า 48rem
  ห้ามตั้ง rule นี้ให้ทั้งหน้า เพราะการ์ด Projects ที่อยู่ในแถวเลื่อนแนวนอนจะหดจนบีบ
  ข้อความยาวที่อยู่ใน `div` จะไม่ได้ rule นี้ ควรใช้ `p` แทน
- `ProjectPopup` มี `max-h` เท่ากับความสูงจอ กล่องที่ซ้อนกันเป็น flex column + `min-h-0`
  เพื่อให้ส่วนรายละเอียดเป็นตัวที่หดลงบนจอเตี้ย ส่วน `.title` ต้องมี `self-start` ไม่งั้นแถบหัวข้อจะยืดเต็มความกว้าง
- การ์ดใน Projects: ใต้ `lg` แต่ละการ์ดกว้างเท่าแถว (`max-lg:w-full max-lg:shrink-0`) และปุ่มขึ้นบรรทัดใหม่ได้ (`max-lg:flex-wrap`, ปุ่มเป็น `flex-1`)
  ใช้ `max-lg:` เพื่อไม่ให้หน้าตาบน desktop เปลี่ยน

## ประวัติการเปลี่ยนแปลงหลัก (2026-12-17)

- ย้ายข้อมูลจาก `src/app/dataset.jsx` (JS ปน JSX และ import รูปทีละไฟล์) ไปไว้ที่ `src/data/content.json`
  ส่วน detail ของ project ที่เคยเป็น JSX เปลี่ยนเป็น field `tech`, `summary`, `features`, `note`
- เพิ่มภาษาไทย: ย้าย layout/page ไปไว้ใต้ `src/app/[lang]/` เพิ่ม redirect และปุ่มสลับภาษา
- เพิ่ม GSAP ได้แก่ คำทักทายพิมพ์ทีละตัว, section เลื่อนขึ้นตอน scroll, ปุ่มใน Tech Stack เด้งทีละอัน,
  popup ขยายเข้า/หดออก และกล่อง "Copied!" แทน `alert()` ส่วน `Reveal.jsx` ตัวเก่าที่ใช้ `motion` (ไม่ได้ติดตั้งไว้) ถูกเขียนใหม่ด้วย GSAP
- แก้บั๊ก: หน้าข้างหลัง popup ยัง scroll ได้, กด Esc ปิด popup ไม่ได้, `<Link>` ครอบ `<button>`,
  `rel` ที่ผิด (ตอนนี้ลิงก์ภายนอกใช้ `<a target="_blank" rel="noopener noreferrer">`)
- เก็บโค้ด: แยก `BulletList` กับ `ArrowButton` ออกมา, ใช้ semantic tag และ heading ให้ถูก, ลบ CSS ที่ไม่ได้ใช้,
  เปลี่ยนชื่อ hook เป็น `.js` เพราะไม่มี JSX
- `README.md` ยังอธิบายโครงสร้างเก่าอยู่ (`dataset.js`, `layout.js`) ยังไม่ได้อัปเดต
