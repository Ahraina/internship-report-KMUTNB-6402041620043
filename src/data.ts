export type Week = { week: string; title: string; tasks: string[]; image?: string }
export type Month = { nameTh: string; nameEn: string; weeks: Week[] }
export const months: Month[] = [
  { nameTh:'มิถุนายน', nameEn:'June', weeks:[
    {week:'Week 1', title:'Orientation & Setup', tasks:['แนะนำหน่วยงาน','ติดตั้งซอฟต์แวร์/สิทธิ์เครือข่าย','ซ่อมบำรุงเบื้องต้นตาม JOB ของนายช่างคอมพิวเตอร์'], image:'/images/1.jfif'},
    {week:'Week 2', title:'Service Desk & Asset', tasks:['รับแจ้งปัญหา','ฝึกดูทะเบียนทรัพย์สิน IT','ศึกษาอุปกรณ์ Scan QR Code เพื่อใช้กับโปรเจคที่ได้รับมอบหมาย'], image:'/images/12.jfif'},
    {week:'Week 3', title:'Web/Automation', tasks:['พัฒนาระบบ stock ของตามที่ได้รับมอบหมาย เนื่องจาก ได้รับปัญหาการ stock ของ และ การเบิกของที่ตอนนี้ยังไม่มีระบบอิเล็กทรอนิกส์ และ ใช้กระดาษ ในการเก็บข้อมูล','ใช้ google sheets ในการเก็บข้อมูล อุปกรณ์และอะไหล่ต่างๆ ที่ใช้ในการเบิก และ ใช้ในการซ่อม'], image:'/images/13.jfif'},
    {week:'Week 4', title:'Computer maintenance', tasks:['เดินงาน JOB ไปตามชั้นต่างๆ เพื่อซ่อมแซมคอมพิวเตอร์ ที่ได้รับแจ้งมาจากพนักงานในศาลปกครอง ผ่าน ระบบรับแจ้งซ่อม','หากอุปกรณ์หรืออะไหล่คอมพิวเตอร์เสียหาย ก็ต้องทำการเบิกของ โดยมีหลักฐานในการเบิกคือ ID JOB หรือ เลขหมายงาน '], image:'/images/3.jfif'}
  ]},
  { nameTh:'กรกฎาคม', nameEn:'July', weeks:[
    {week:'Week 1', title:'Attend training', tasks:['เข้ารับการอบรม เมื่อมีผู้อบรมมาสอนการใช้งานโปรแกรมต่างๆ การเขียนโปรแกรมต่างๆ เช่น flutter , JS , SQL',], image:'/images/4.jfif'},
    {week:'Week 2', title:'Conference Setup', tasks:['เมื่อมีงานคดี ก็ต้องไปเตรียมจัดห้องประชุม ไว้สำหรับพิพากษา และ พิจารณาคดี','การเช็ค Network , คอมพิวเตอร์ , กล้อง , เสียง และ อื่นๆ เพื่อให้พร้อมใช้งานได้'], image:'/images/5.jfif'},
    {week:'Week 3', title:'Data engineer', tasks:['ศึกษาหาข้อมูลเกี่ยวกับเครื่องเซิฟเวอร์ และ การดูแล','รู้จักการใช้งานและการรักษาเบื้องต้น'], image:'/images/7.jfif'},
    {week:'Week 4', title:'Data engineer', tasks:['ในแต่ละวันพนักงานจะมีกะหรือเวนสำหรับดูห้อง Server','เปลี่ยน log เครื่องเซิฟเวอร์และดูแลทุกๆ 2-3 วัน'], image:'/images/8.jfif'}
  ]},
  { nameTh:'สิงหาคม', nameEn:'August', weeks:[
    {week:'Week 1', title:'Conference Setup', tasks:['จัดห้องประชุมใช้สำหรับการประชุมทางไกลกับศาลที่ประเทศจีน','ดูแลเรื่อง Application , เสียง , การจัดมุมกล้อง'], image:'/images/10.jfif'},
    {week:'Week 2', title:'Conference Setup', tasks:['ดูแลเรื่องเสียง การจัดการห้องประชุมสำหรับเด็กนักเรียนมาดูงานที่ศาลปกครอง',], image:'/images/11.jfif'},
    {week:'Week 3', title:'Hardware Maintenance', tasks:['JOB งานซ่อมแซมคอมพิวเตอร์เนื่องจากเปิดไม่ติด','ต้องการเปลี่ยนอะไหล่คอมให้ดีขึ้นเนื่องจากคอมพิวเตอร์ค่อนข้างเก่า'], image:'/images/2.jfif'},
    {week:'Week 4', title:'Server Maintenace', tasks:['การเปลี่ยนและดูแลชุดเทปสำหรับบันทึกข้อมูลสำรอง','ป้องกันข้อมูลสูญหาย'], image:'/images/9.jfif'}
  ]},
  { nameTh:'กันยายน', nameEn:'September', weeks:[
    {week:'Week 1', title:'Develop System', tasks:['เริ่มการพัฒนาระบบ stock ของ ตามที่ได้รับมอบหมาย','ศึกษาการใช้ App Script'], image:'/images/14.jfif'},
    {week:'Week 2', title:'Database', tasks:['เริ่มการหาที่เก็บฐานข้อมูล ซึ่งก็คือ Supabase','ศึกษาการใช้ Supabase '], image:'/images/15.jfif'},
    {week:'Week 3', title:'Database', tasks:['เปลี่ยนฐานข้อมูลเป็น google sheets แทน เนื่องจากปัญหาทางด้านแผนกเทคโนโลยีสารสนเทศ','ทำการเชื่อม google sheets กับ App Scrpit เพื่อเรื่อมต้นการเขียนระบบ'], image:'/images/16.jfif'},
    {week:'Week 4', title:'Design UX/UI', tasks:['ออกแบบหน้า login , register ','ทำการเขียนระบบให้เก็บ token และเข้ารหัสไว้ เพื่อความปลอดภัย ข้อมูลจะถูกเก็บไว้ใน google sheets ในรูปแบบการเข้ารหัสระบบจัดเก็บรหัสผ่านในรูปแบบ Salted Hash โดยใช้อัลกอริทึมเข้ารหัสที่ปลอดภัย เช่น bcrypt หรือ PBKDF2 เพื่อป้องกันการย้อนถอดรหัส และเพิ่มความปลอดภัยด้วยการใช้ Salt เฉพาะของแต่ละผู้ใช้'], image:'/images/17.jfif'}
  ]},
  { nameTh:'ตุลาคม', nameEn:'October', weeks:[
    {week:'Week 1', title:'Develop Request Page', tasks:['เขียนระบบการขอเบิกของพนักงานนายช่างคอมพิวเตอร์ หรือ user','จะมี ID JOB ที่จะเป็นต้องกรอก เพื่อป้องกันไม่ให้เบิกมั่วๆโดยไม่มีหลักฐานการเบิก'], image:'/images/18.jfif'},
    {week:'Week 2', title:'Develop Status Page', tasks:['เขียนระบบการดูสถานะคำขอของ user ที่ส่งไปยัง Admin เพื่อให้ Admin อนุมัติการเบิกของ','สถานะคำขอจะมี approved , pending และ deny '], image:'/images/19.jfif'},
    {week:'Week 3', title:'Develop Scan QR Code', tasks:['การทำระบบใช้เครื่องสแกน สำหรับสแกนอุปกรณ์และอะไหล่ต่างๆ เข้า ฐานข้อมูล','การสแกน จะสแกนตรง ซีเรียลนัมเบอร์ ของอุปกรณ์'], image:'/images/20.jfif'},
    {week:'Week 4', title:'Develop Management', tasks:['เขียนระบบสำหรับ Admin เพื่อการดูคำขอเบิก และ สามารถอนุมัติหรือปฎิเสธ','รายการคำขอจะแบ่งเป็นหมวดหมู่ตาม ID JOB เพื่อการดูรายการที่ไม่ยุ่งยาก'], image:'/images/21.jfif'}
  ]},
  { nameTh:'พฤศจิกายน', nameEn:'November', weeks:[
  {week:'Week 1', title:'Computer maintenance', tasks:[
    'ซ่อมแซมคอมพิวเตอร์ตามที่ได้รับแจ้งมาตาม Ticket',
    'ทำการเบิกของซ่อมแซมคอมพิวเตอร์ โดยทดลองใช้ระบบ Inventory Management System'
  ], image:'/images/30.jfif'},
  {week:'Week 2', title:'Develop Software', tasks:[
    'ปรับปรุงโครงสร้างฐานข้อมูล Google Sheets',
    'เพิ่มระบบจัดการข้อมูลอุปกรณ์และประวัติการเบิก'
  ], image:'/images/31.PNG'},
  {week:'Week 3', title:'Configure', tasks:[
    'ทำการติดตั้งและ Setup คอมพิวเตอร์ โดยจำ S/N เครื่องเพื่อลงในฐานข้อมูล',
    'ลงโปรแกรมเริ่มต้นให้พนักงานใหม่'
  ], image:'/images/24.jfif'},
  {week:'Week 4', title:'Configure', tasks:[
    'ทำการติดตั้งและ Setup คอมพิวเตอร์ โดยจำ S/N เครื่องเพื่อลงในฐานข้อมูล',
    'ลงโปรแกรมเริ่มต้นให้พนักงานใหม่'
  ], image:'/images/25.jfif'}
]},

{ nameTh:'ธันวาคม', nameEn:'December', weeks:[
  {week:'Week 1', title:'Conference Setup', tasks:[
    'จัดการงาน Conference เพื่อการประชุม',
    'setup Network และ config ต่างๆเพื่อไม่ให้มีปัญหาในการประชุม'
  ], image:'/images/26.jfif'},
  {week:'Week 2', title:'Configure', tasks:[
    'ทำการติดตั้งและ Setup คอมพิวเตอร์ โดยจำ S/N เครื่องเพื่อลงในฐานข้อมูล',
    'ลงโปรแกรมเริ่มต้นให้พนักงานใหม่'
  ], image:'/images/27.jfif'},
  {week:'Week 3', title:'Network Configure', tasks:[
    'ประสานงานกับ NT เพื่อทำการเปิดจุดสัญญาณสำหรับตึกใหม่ที่พึ่งสร้างเสร็จ',
    'Setup คอมพิวเตอร์พนักงานที่ย้ายจากตึกเก่ามาตึกใหม่ และ Config ค่า Network , VPN ,IP/TCP'
  ], image:'/images/28.jfif'},
  {week:'Week 4', title:'Computer troubleshooting', tasks:[
    'แก้ไขปัญหาคอมพิวเตอร์ใช้งานไม่ได้ , เปิดโปรแกรมไม่ได้ ที่ตึกใหม่',
    'ลงโปรแกรมพื้นฐานสำหรับ Windows เนื่องจากใช้คอมพิวเตอร์ใหม่'
  ], image:'/images/29.jfif'}
]},

{ nameTh:'มกราคม', nameEn:'January', weeks:[
  {week:'Week 1', title:'Network Configure & Computer Setup', tasks:[
    'ในสัปดาห์นี้จะทำการ Config Network และ Setup โปรแกรมให้คอมพิวเตอร์ทั้งหมดในตึกใหม่',
    'ประสานงานกับ NT เพื่อเปิดจุดสัญญาณตามแต่ละจุดที่อยู่ในแผลน'
  ], image:'/images/22.jfif'},
  {week:'Week 2', title:'Network Configure & Computer Setup', tasks:[
    'Config Network และ Setup โปรแกรมให้คอมพิวเตอร์ทั้งหมดในตึกใหม่',
    'ประสานงานกับ NT เพื่อเปิดจุดสัญญาณตามแต่ละจุดที่อยู่ในแผลน'
  ], image:'/images/22.jfif'},
  {week:'Week 3', title:'Network Configure & Computer Setup', tasks:[
    'ตรวจเช็ค VPN , Network ว่าใช้ได้หรือไม่',
    'แก้ปัญหา Network ใช้ไม่ได้ ทำการประสานงานกับ NT เพื่อเปิดจุดสัญญาณ'
  ], image:'/images/22.jfif'},
  {week:'Week 4', title:'Network Configure & Computer Setup', tasks:[
    'ทำงานตามที่ได้รับมอบหมายจากพี่เลี้ยง เนื่องจากช่วงนี้ค่อนข้างวุ่นวายในการ Setup คอมพิวเตอร์ที่ตึกใหม่',
    'แบ่งทีมเพื่อตรวจเช็ค Network และ Computer ให้ใช้งานได้ที่ตึกใหม่ ใช้เวลาประมาณ 3-4 เดือนกว่าจะเสร็จทั้งหมด'
  ], image:'/images/22.jfif'}
]},

{ nameTh:'กุมภาพันธ์', nameEn:'February', weeks:[
  {week:'Week 1', title:'Develop Software', tasks:[
    'อัพเดทฐานข้อมูลสำหรับการใช้ระบบ Inventory Management System',
    'ตรวจสอบข้อผิดพลาดทั้งหมดของฐานข้อมูล'
  ], image:'/images/database.PNG'},
  {week:'Week 2', title:'Develop Software', tasks:[
    'นำระบบไปทดลองใช้งานจริง และ อัพเดทฟังชันก์ต่างๆตามที่ได้รับมอบหมาย',
    'ติดตามปัญหาหลัง Deploy และแก้ไขโค้ดตาม Requirements'
  ], image:'/images/40.PNG'},
  {week:'Week 3', title:'Develop Software', tasks:[
    'แก้ไข BUG user ส่งคำขอเบิกไม่ได้',
    'แก้ไข BUG  admin อนุมัติคำขอเบิกไม่ได้'
  ], image:'/images/40.PNG'},
  {week:'Week 4', title:'Develop Software', tasks:[
    'ปรับปรุงระบบตาม Feedback',
    'แก้ไขจุดบกพร่องเพิ่มเติม'
  ], image:'/images/40.PNG'}
]},

{ nameTh:'มีนาคม', nameEn:'March', weeks:[
  {week:'Week 1', title:'Develop Software', tasks:[
    'ระบบเสร็จสมบูรณ์ ไม่มีปัญหาใดๆ',
    'เริ่มทดลองใช้งานระบบ Inventory Management System'
  ], image:'/images/45.PNG'},
  {week:'Week 2', title:'Develop Software', tasks:[
    'แก้ไขหน้า User และ ปัญหา bug ต่างๆระหว่างใช้งาน',
    'ซ่อมแซมคอมพิวเตอร์ตามที่ได้รับมอบหมายแจ้งมาตาม Ticket'
  ], image:'/images/46.PNG'},
  {week:'Week 3', title:'Develop Software', tasks:[
    'นำเสนอผลงานต่อพี่เลี้ยงและทีมงาน',
    'อธิบายขั้นตอนการทำงานของระบบ'
  ], image:'/images/50.PNG'},
  {week:'Week 4', title:'Develop Software', tasks:[
    'สรุปประสบการณ์สหกิจศึกษา',
    'ส่งมอบงานและเอกสารทั้งหมด'
  ], image:'/images/60.PNG'}
]},
]