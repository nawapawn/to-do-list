const steps = [
  {
    title: "เพิ่มงานที่อยากทำ",
    description: "พิมพ์ชื่องานในช่อง Add a task แล้วกด Add หรือ Enter",
  },
  {
    title: "ค้นหาและเลือกงานที่ต้องการดู",
    description: "ใช้ช่อง Search tasks เพื่อค้นหาจากชื่อ เลือก Active เพื่อดูงานที่ยังค้าง หรือ Completed เพื่อดูงานที่เสร็จแล้ว",
  },
  {
    title: "อัปเดตงานระหว่างวัน",
    description: "ติ๊กช่องข้างงานเมื่อทำเสร็จ กดไอคอนดินสอเพื่อแก้ชื่อ หรือกด × เพื่อลบงาน กด Enter เพื่อบันทึกชื่อใหม่ หรือ Escape เพื่อยกเลิก",
  },
];

function PersonalGuide() {
  return (
    <article className="card personal-guide" lang="th" aria-labelledby="guide-title">
      <h2 id="guide-title">จัดการงานในแบบของคุณ</h2>
      <p className="guide-intro">
        ใช้ to-do-list จดงานที่ต้องทำ ติดตามความคืบหน้า และกลับมาทำต่อเมื่อพร้อม
      </p>
      <a className="btn btn-primary guide-start" href="#tasks">ไปที่รายการงาน</a>

      <section aria-labelledby="guide-steps">
        <h3 id="guide-steps">วิธีใช้งาน</h3>
        <ol className="guide-steps">
          {steps.map(({ title, description }) => (
            <li key={title}>
              <h4>{title}</h4>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="guide-note" aria-labelledby="guide-storage">
        <h3 id="guide-storage">กลับมาทำต่อได้</h3>
        <p>
          แถบความคืบหน้าแสดงจำนวนงานที่ทำเสร็จจากงานทั้งหมด
          รายการจะบันทึกในเบราว์เซอร์ที่ใช้อยู่ และยังอยู่เมื่อเปิดเว็บใหม่ในเบราว์เซอร์เดิม
        </p>
      </section>
    </article>
  );
}

export default PersonalGuide;
