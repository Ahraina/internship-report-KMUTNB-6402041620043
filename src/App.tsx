import Navbar from './Navbar'
import MonthAccordion from './MonthAccordion'
import { months } from './data'
import Timeline from './components/Timeline'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
       <section id="home" className="section">
  <div className="container hero-two">
    {/* ซ้ายสุด = สรุปฝึกงาน */}
    <div className="hero-text">
      <h1>สรุปรายงานฝึกงานสถานประกอบการศาลปกครอง</h1>
      <p>
        คณะครุศาสตร์อุตสาหกรรม · ภาควิชา <b>คอมพิวเตอร์ศึกษา</b> · KMUTNB
      </p>
      <p className="badge">
        สถานที่ฝึกงาน: <b>ศาลปกครอง</b> · แผนก/งาน: <b>เทคโนโลยีสารสนเทศ</b>
      </p>
    </div>

    {/* ขวา = การ์ดเดียว มีรูปซ้าย + ข้อความขวา */}
    <div className="card idcard-row">
      <img
        src="/images/profile.jfif"      // ไฟล์อยู่ public/images/profile.jfif
        alt="บัตรนักศึกษาฝึกงาน"
        className="id-photo"
      />

      <div className="id-info">
        <h3>KMUTNB · Internship</h3>
        <p><b>ชื่อ:</b> นายธนรัตน พันลำภักดิ์</p>
        <p><b>Student Name:</b> THANARAT PANLAMPARK</p>
        <p>รหัสนักศึกษา: 6402041620043</p>
        <p>สาขา: คอมพิวเตอร์ศึกษา</p>
        <hr />
        <p style={{ color: 'var(--muted)', marginTop: 6 }}>
          ระยะเวลาฝึกงาน : 9 มิ.ย. 2568 – 31 มี.ค. 2569
        </p>
      </div>
    </div>
  </div>
</section>


        {/* ===== ABOUT ===== */}
        <section id="about" className="section alt">
          <div className="container">
            <h2>ประวัติและข้อมูลสถานประกอบการ</h2>

            <div className="grid-3" style={{ marginTop: 14 }}>
              <div className="card">
                <h3>ศาลปกครองคืออะไร</h3>
                <img
                  src="/images/AdminCourt.jpg" 
                  alt="ศาลปกครอง"
                  style={{ width: '100%', borderRadius: '12px', marginBottom: '12px' }}
                />
                <p>
                 เป็นศาลยุติธรรม เฉพาะด้านกฎหมายมหาชน ทำหน้าที่พิจารณาพิพากษาคดีระหว่างประชาชน/เอกชนกับ หน่วยงานทางปกครองหรือเจ้าหน้าที่ของรัฐ เพื่อคุ้มครองสิทธิและตรวจสอบการใช้อำนาจรัฐให้เป็นไปตามกฎหมาย

จัดตั้งตาม พระราชบัญญัติจัดตั้งศาลปกครองและวิธีพิจารณาคดีปกครอง พ.ศ. 2542 และเริ่มเปิดดำเนินงานจริง พ.ศ. 2544

หลักการสำคัญ: ความเป็นอิสระของตุลาการ, ความรวดเร็ว–เป็นธรรม–โปร่งใส, การคุ้มครองสิทธิของประชาชนและประโยชน์สาธารณะ
                </p>
                <ul>
                  <li>คดีคำสั่ง/การกระทำทางปกครอง
เช่น เพิกถอน–ไม่ออกใบอนุญาต, สั่งรื้อถอน, คำสั่งทางวินัย, การประเมิน/เรียกค่าธรรมเนียมตามกฎหมายเฉพาะ</li>
                  <li>ดีสัญญาทางปกครอง
เช่น สัญญาจัดซื้อจัดจ้าง โครงการก่อสร้างสาธารณูปโภค สัมปทาน/ให้ใช้ทรัพยากรสาธารณะ</li>
                  <li>คดีละเมิดของหน่วยงานรัฐหรือเจ้าหน้าที่
เช่น ความเสียหายจากการใช้อำนาจโดยมิชอบ ละเลยต่อหน้าที่ที่กฎหมายกำหนด</li>
<li>คดีเกี่ยวกับทรัพยากรธรรมชาติ/สิ่งแวดล้อม และการเวนคืนเพื่อประโยชน์สาธารณะ</li>
<li>คดีสถานะของข้าราชการ/เจ้าหน้าที่ของรัฐ
เช่น บรรจุแต่งตั้ง เลื่อนขั้น เงินเดือน บำเหน็จบำนาญ (เมื่อเป็นข้อพิพาททางปกครอง)</li>
                </ul>
              </div>

              <div className="card">
                <h3>บริการประชาชน/ระบบอิเล็กทรอนิกส์</h3>
                <img
                  src="/images/tech.png" 
                  alt="ศาลปกครอง"
                  style={{ width: '100%', borderRadius: '12px', marginBottom: '12px' }}
                />
                <ul>
                  <li>e-Filing / e-Service สำหรับยื่นคำฟ้อง/ยื่นคำคู่ความ/ตรวจสถานะคดีทางออนไลน์</li>
                  <li>ค้นคำพิพากษา/คำสั่ง ผ่านฐานข้อมูลคำพิพากษา</li>
                  <li>แจ้งวันนัดพิจารณา และการประชุมผ่านระบบอิเล็กทรอนิกส์/วิดีโอคอนเฟอเรนซ์ (ในคดีที่ศาลอนุญาต)</li>
                  <li>ช่องทาง รับคำปรึกษาทางกฎหมายขั้นต้น/คู่มือประชาชน และศูนย์บริการข้อมูลคดี</li>
                  <li>e‑Litigation Portal (หรือเรียก “ระบบงานคดีปกครองอิเล็กทรอนิกส์”)

ใช้งานในการ ยื่นฟ้อง/ยื่นเอกสาร/ชำระค่าธรรมเนียมทางออนไลน์ ตั้งแต่ต้นกระบวนการจนสิ้นสุดคดี.</li>
<li>ให้ผู้ใช้งานตรวจสอบสถานะคดี ดูเอกสารที่อัปโหลด และรับคำสั่ง/คำพิพากษาผ่านระบบออนไลน์</li>
<li>ร่วมกับ สำนักงานพัฒนารัฐบาลดิจิทัล (DGA) เปิดบริการให้ผู้ใช้ “ขอสำเนาคำพิพากษาหรือคำสั่งศาลปกครอง” ผ่านแอปได้แล้ว</li>
<li>ระบบสำหรับประชาชนแบบ ไม่มีตัวแทน (self-representation) และลดเอกสารแบบกระดาษเต็มที่

จากเอกสารของ KAS ระบุว่า “From filing cases and submitting evidence to deliberating judgments, everything can now be done online.”</li>
                </ul>
              </div>

              <div className="card">
                <h3>หน้าที่นักศึกษาฝึกงาน</h3>
                 <img
                  src="/images/intership.jpg" 
                  alt="ศาลปกครอง"
                  style={{ width: '100%', borderRadius: '12px', marginBottom: '12px' }}
                />
                <ul>
                  <li>Service Desk & User Support</li>
                  <p>รับแจ้งเหตุขัดข้อง (Ticket/โทร/Walk-in) จัดลำดับความเร่งด่วน เปิด–ปิดงานในระบบ

ตรวจสอบ/แก้ไขเบื้องต้น: OS, Driver, Printer/Scanner, Mail, Office, Proxy/SSL, VPN

รีโมตช่วยเหลือ (Remote Assist) และคู่มือ How-to ให้ผู้ใช้งาน</p>
                  <li>โครงข่าย/ระบบกลาง (Network & Systems)</li>
                   <p>ตรวจสถานะอุปกรณ์เครือข่าย (Switch/AP/Firewall), พอร์ตดับ/ชนแชนแนล

ตั้งค่าเบื้องต้น VLAN, SSID, Access-Control ตามแผนงานไอที

แก้ไข LAN/ปลายสาย/พอร์ต, จัดเก็บ sơผังพอร์ต/แผนผังเครือข่ายย่อย

หลักฐาน/ส่งมอบ: Network Mini-Map, Checklist สถานะอุปกรณ์, บันทึกเปลี่ยนแปลง (Change Log)</p>
                  <li>ระบบประชุม/พิจารณาคดีออนไลน์ (Conference/AV)</li>
                  <p>เตรียมห้องประชุม/ไมค์/กล้อง/จอ/Codec, ทดสอบก่อนใช้งาน

ดูแลการประชุม/ศาลคอนเฟอเรนซ์, บันทึกข้อขัดข้องและแนวแก้
</p>
                  <li>งานพัฒนา Web/Automation ภายใน</li>
                  <p>พัฒนาเว็บ/หน้าแดชบอร์ดหรือ Google Apps Script (เช่น สต็อก IT, แบบฟอร์ม, แจ้งเตือน)

ออกแบบฐานข้อมูลเบื้องต้น/โครงสร้างไฟล์, เขียนเอกสาร API/Flow การทำงาน

ทดสอบ UAT กับผู้ใช้, รับฟีดแบ็กและปรับปรุง</p>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="about2" className="section alt">
  <div className="container">

    {/* กล่องภาพอยู่ตรงกลาง */}
    <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
      <div
        className="card"
        style={{
          maxWidth: 600,
          textAlign: "center",
          padding: 20,
          background: "var(--surface)",
        }}
      >
        <img
          src="/images/gg.png"
          alt="แผนภาพโครงสร้างศาลปกครอง"
          style={{
            width: "100%",
            borderRadius: "12px",
            marginBottom: "20px",
            boxShadow: "0 0 10px rgba(0,0,0,0.3)",
          }}
        />
        {/* คำอธิบายด้านล่างภาพ */}
        <p style={{ textAlign: "left", lineHeight: 1.6 }}>
          ศาลปกครองมีโครงสร้างแบ่งออกเป็น 3 ระดับหลัก ได้แก่
          <li> ศาลปกครองสูงสุด</li> ทำหน้าที่วางบรรทัดฐานและพิจารณาอุทธรณ์คำพิพากษา,
          <li> ศาลปกครองกลาง</li> ทำหน้าที่พิจารณาคดีปกครองในชั้นต้นในคดีที่มีความสำคัญระดับประเทศ
          และ <li>ศาลปกครองภูมิภาค</li> รับผิดชอบพิจารณาคดีในพื้นที่ต่าง ๆ ของประเทศ
          โดยมี <li>สำนักงานศาลปกครอง</li> ทำหน้าที่ด้านธุรการและสนับสนุนการดำเนินงานของศาลทั้งหมด
        </p>
      </div>
    </div>
  </div>
</section>

        
<section id='log' className='section alt'>
  <div className='container'>
    <h2>ช่วงระยะเวลาการปฏิบัติงานสหกิจศึกษา</h2>
    <p style={{color:'var(--muted)'}}>โฮเวอร์หรือแท็บที่แต่ละเดือนเพื่อดูรายละเอียด</p>
    <Timeline />
  </div>
</section>
        <section id="org" className="section">{/* ... */}</section>
        <section id="log" className="section alt">
          <div className="container">
            <h2>บันทึกการปฏิบัติงานสหกิจศึกษา</h2>
            <p style={{ color: 'var(--muted)' }}>
              เลือกเดือนเพื่อดูรายละเอียดรายสัปดาห์ พร้อมรูปภาพประกอบ
            </p>
            <MonthAccordion months={months} />
          </div>
        </section>
      </main>
      

      <footer className="footer">
        <div className="container">© 2025 KMUTNB · Internship at Administrative Court</div>
      </footer>
      <button
        className="toTop"
        id="toTop"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑
      </button>
    </>
  )
}
