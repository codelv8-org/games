# CodeLV8 Games

เว็บ Game Showcase ของค่าย CodeLV8 เป็นเว็บไฟล์นิ่ง (HTML/CSS/JS) ไม่ต้อง build รันบน GitHub Pages

## โครงสร้าง

```
index.html               หน้าเว็บหลัก
404.html                 หน้าไม่พบ
assets/js/games.js       รายการเกม (แก้ไฟล์นี้เพื่อเพิ่ม/แก้เกม)
assets/js/app.js         ตัวแสดงผล (Hero, ตัวกรอง, การ์ด, หน้ารายละเอียด)
assets/css/style.css     หน้าตาเว็บ
assets/img/games/        ภาพปกเกม (.webp, 16:9)
.github/workflows/pages.yml  Deploy อัตโนมัติเมื่อ push เข้า main
```

## เพิ่มเกมใหม่

1. วางภาพปกที่ `assets/img/games/<id>.webp` (แนะนำ 1600×900 ไม่เกิน 400 KB)
2. เพิ่มรายการใน `assets/js/games.js` ตาม field ของเกมอื่น
3. `status`: `live` (เปิดให้เล่น) · `dev` (กำลังพัฒนา) · `prototype` (ต้นแบบ)
4. ใส่ `playUrl` เมื่อเกมเปิดให้เล่นแล้ว ปุ่ม "เล่นเลย" จะขึ้นเอง
5. ตั้ง `featured: true` ให้เกมที่ต้องการขึ้น Hero ด้านบน (ใช้รายการแรกที่เจอ)

ลิงก์ตรงไปหน้ารายละเอียดเกม: `.../#game=<id>`

## ทดสอบในเครื่อง

```
npx serve .
```
หรือ `python -m http.server 8080` แล้วเปิด http://localhost:8080

## เปิด GitHub Pages (ครั้งแรกครั้งเดียว)

Settings → Pages → Build and deployment → Source: **GitHub Actions**
