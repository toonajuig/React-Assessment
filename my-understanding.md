1. เริ่มแรกดูโปรเจคแล้วให้ ai ช่วยดูการสร้างโครง component ให้เป็น best practice ก่อน โดยทำ Navbar => HomePage => OwnerPage

2. แล้วเริ่มสร้าง Navbar ต่อเลย โดยใช้ NavLink ที่เอามาจาก react router dom มาสร้างโดยใช้ isActive NavLinkแล้วจะไปหน้า home กับ owner

3. สร้าง Homepage กับ OwnerPage เป็น html + แต่ง tailwind เปล่าๆมาก่อน

4. ไปทำ route ที่ App.jsx เขื่อมแต่ละ component
   แนวคิดการทำ
   ทำ BrowserRouter ตัวห่อทั้งแอป ทำให้ทุก component
   ทำ Routes เป็นกล่องที่รวม Route ทั้งหมดไว้ จะเลือก Route ที่
   ทำ Route กำหนดว่า pathไหน แสดง component อะไร

5. มาดูหน้าHome ว่ามีอะไรบ้าง
   สร้างโครเปล่า UserSection.jsx กับ AdminSection.jsx ไว้
   สร้าง state ชื่อ activeSection ค่าเริ่มต้นคือ "user"
   สร้างปุ่ม on click ให้เมื่อคลิกแล้วจะเรียกใช้ activeSection ซึ่งมี 2 section user กับ admin โดยใส่ condition การเรียกไว้

6. สร้างตาราง Membertable โดยเขียนเหมือน html + tailwind ขึ้นมาเพื่อให้มาแสดงหน้า home ก่อน แล้วค่อยมาคิดการดึงแต่ละตัวมาใช้
   แนวคิดการสร้างต่อ ตารางนี้ต้องมี การดึงชื่อมาใช้ มีการโชว์ตารางเมื่อคลิก แล้วก็ปุ่ม delete
   เขียน function เพื่อ รับ props ทั้ง 3ตัวนี้ต่อ
   -members จะแสดงข้อมูลใคร
   -showActions จะให้ลบได้ไหม
   -onDelete ถ้าลบจะให้ใครจัดการ

7. ไปทำตัว UserSection ต่อโดยใช้ Use Effect ในการ fetch api จากโจทย์มา

8. มาทำ AdminSection ต่อ คล้ายๆ UserSection ที่ทำมา แต่ครั้งนี้ต้องมีฟอร์มเพิ่ม
   ต้องมี state เก็บค่า input 3 ตัว name lastName position
   พิมพ์อะไรลงไปก็ไหลเข้า state ตัวนั้นเลย
   เขียน handleSave ไว้ พอกด save ก็ส่ง POST ไป api เพิ่มคนใหม่ แล้วก็เคลียร์ฟอร์มให้ว่าง
   handleDelete ส่ง method DELETE ลบจาก api ตาม id ที่ส่งมา
   ส่วนตารางก็ใช้ MembersTable เดิมที่ทำไว้ แค่ส่ง showActions={true} เข้าไป
   ปุ่ม Delete โผล่มาเอง ไม่ต้องเขียนซ้ำ ดีตรงนี้แหละที่ทำ component ให้ reuse ได้

9. ทำ OwnerPage ใส่ข้อมูลส่วนตัวเข้าไป
   หัวข้อเอาแบบ "38 Thirawat (Toon) - JSD12" ตามต้นฉบับ
   รูปโปรไฟล์ดึง url รูปหมาจาก unsplash มาใช้
