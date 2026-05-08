1. เริ่มแรกดูโปรเจคแล้วให้ ai ช่วยดูการสร้าง component ให้เป็น best practice ก่อน โดยทำ Navbar => HomePage => OwnerPage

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
