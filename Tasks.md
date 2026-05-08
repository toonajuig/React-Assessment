# Tasks — Generation Thailand React Assessment

## Project Overview
React 19 SPA พัฒนาด้วย Vite โดยเชื่อมต่อ API จาก mockapi.io เพื่อจัดการข้อมูล members

**API Base URL:** `https://67eca027aa794fb3222e43e2.mockapi.io/members`

---

## Design Direction — Minimal Clean Style

ออกแบบให้สะอาด อ่านง่าย โดยยังใช้โครงสร้างเดิมแต่ปรับ visual ให้ดูดีขึ้น:

| ส่วน | แนวทาง |
|------|--------|
| **สี** | พื้นหลัง `slate-50`, card `white`, accent `indigo-600` |
| **Navbar** | พื้นหลังขาว มี `shadow-sm` และ `border-b` แทนเส้นธรรมดา |
| **ปุ่ม Tab** | สไตล์ pill/tab — active = `bg-indigo-600 text-white`, inactive = `border text-slate-600` |
| **ตาราง** | มี `rounded-lg`, `shadow-sm`, header สี `slate-100`, แถวสลับสี (striped), hover highlight |
| **ฟอร์ม** | input มี `border`, `rounded-md`, `focus:ring` สี indigo, ปุ่ม Save สี `indigo-600` |
| **ปุ่ม Delete** | `text-red-500` + hover เป็น `text-red-700` แทนการใช้ปุ่มใหญ่ |
| **Owner Page** | รูปโปรไฟล์ทรงกลม (`rounded-full`), bio อยู่ใน card มี shadow |
| **Typography** | หัวข้อใช้ `font-bold tracking-tight`, body ใช้ `text-slate-700` |

---

## Tasks

### 1. Layout & Navigation
- [ ] สร้าง `Navbar` component — พื้นหลังขาว มี `shadow-sm border-b` แสดงลิงก์ **Home** และ **Owner** (มุมบนขวา) สี `indigo-600` เมื่อ active
- [ ] ตั้งค่า React Router — เส้นทาง `/` (Home) และ `/owner` (Owner)

---

### 2. Home Page (`/`)
- [ ] สร้างหน้า `HomePage` — แสดงหัวข้อ "Generation Thailand React - Assessment" ด้วย `font-bold tracking-tight`
- [ ] เพิ่มปุ่มแบบ **Tab/Pill** สำหรับ **User Home Section** และ **Admin Home Section** — active tab สี `indigo-600` พื้นขาว, inactive สี `slate-500`
- [ ] สร้าง state `activeSection` เพื่อควบคุมว่ากำลังแสดง section ไหน (`'user'` หรือ `'admin'`)

---

### 3. User Home Section
- [ ] สร้าง component `UserSection`
- [ ] ดึงข้อมูล members จาก API ด้วย `fetch()` ใน `useEffect`
- [ ] แสดงข้อมูลใน `MembersTable` (อ่านอย่างเดียว) — คอลัมน์: Name, Last Name, Position

---

### 4. Admin Home Section
- [ ] สร้าง component `AdminSection`
- [ ] สร้างฟอร์ม "Create User Here" — input มี `rounded-md border focus:ring-indigo-500`, ปุ่ม Save สี `indigo-600`
- [ ] เมื่อกด Save → ส่ง POST `/members` เพื่อสร้าง member ใหม่ แล้ว reset ฟอร์ม
- [ ] แสดงตาราง members พร้อมคอลัมน์ Action ที่มีปุ่ม **Delete** สี `red-500`
- [ ] เมื่อกด Delete → ส่ง DELETE `/members/:memberId` แล้วอัปเดตตารางทันที

---

### 5. Owner Page (`/owner`)
- [ ] สร้างหน้า `OwnerPage`
- [ ] แสดงชื่อเจ้าของในรูปแบบ: `{student_id} {ชื่อ} ({ชื่อเล่น}) - {batch}`
- [ ] แสดงรูปโปรไฟล์ทรงกลม (`rounded-full w-32 h-32 object-cover`) พร้อม shadow
- [ ] แสดงหัวข้อ "Short Biography:" พร้อมข้อความแนะนำตัวใน card สีขาวมี `shadow-sm rounded-lg`

---

### 6. Reusable Table Component
- [ ] สร้าง component `MembersTable` ที่รับ props:
  - `members` — ข้อมูลที่จะแสดง
  - `showActions` — `true` = แสดงคอลัมน์ Action (Admin), `false` = ซ่อน (User)
  - `onDelete` — ฟังก์ชันที่เรียกเมื่อกด Delete
- [ ] ตารางมี `rounded-lg shadow-sm overflow-hidden`, header สี `bg-slate-100`, แถวสลับสี `even:bg-slate-50`, hover `hover:bg-indigo-50`

---

### 7. DESIGN.md — Technical Design Document
- [ ] อธิบายการแบ่ง UI เป็น components และเหตุผล
- [ ] อธิบาย state variables ที่สร้างและเหตุผล
- [ ] อธิบายการจัดการ state: Passing Props vs React Context
- [ ] อธิบายการใช้ `useEffect` hook และเหตุผล
- [ ] อธิบายว่าสามารถใช้ `fetch()` โดยไม่มี `useEffect` ได้ไหม และทำไม
- [ ] อธิบายว่า `fetch()` ควรเป็น synchronous หรือ asynchronous และทำไม
- [ ] บันทึกข้อสังเกตและคำถามเพิ่มเติมเกี่ยวกับ React / Frontend

---

## API Reference

| Method | Endpoint | การใช้งาน |
|--------|----------|-----------|
| GET | `/members` | ดึงรายชื่อ members ทั้งหมด |
| GET | `/members/:memberId` | ดึงข้อมูล member คนเดียว |
| POST | `/members` | สร้าง member ใหม่ |
| PUT | `/members/:memberId` | แก้ไขข้อมูล member |
| DELETE | `/members/:memberId` | ลบ member |
