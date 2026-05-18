import React, { useMemo, useState } from 'react'

type Item = { label: string; note?: string; img?: string }
type MonthBlock = {
  key: string
  monthTH: string
  yearBE: number
  items?: Item[]
}

const data: MonthBlock[] = [
  { key:'2025-06', monthTH:'มิถุนายน',  yearBE:2568, items:[
    { label:'Orientation & Setup', note:'แนะนำหน่วยงาน ติดตั้งซอฟต์แวร์ ตั้งค่าเครือข่าย' },
    { label:'ID/Access', note:'Request สิทธิ AD/Email/ระบบภายใน' }
  ]},
  { key:'2025-07', monthTH:'กรกฎาคม',  yearBE:2568, items:[
    { label:'Service Desk', note:'รับแจ้งปัญหาเครื่องลูกข่าย/Network' },
    { label:'Asset & QR', note:'ลงทะเบียนอุปกรณ์ ติด QR' }
  ]},
  { key:'2025-08', monthTH:'สิงหาคม',   yearBE:2568, items:[
    { label:'Web/Automation', note:'พัฒนาเว็บงานภายใน + Apps Script' }
  ]},
  { key:'2025-09', monthTH:'กันยายน',   yearBE:2568, items:[
    { label:'Security & Backup', note:'สำรอง/กู้คืน ทดสอบ DR' }
  ]},
  { key:'2025-10', monthTH:'ตุลาคม',    yearBE:2568, items:[
    { label:'Conference', note:'ดูแลห้องประชุม/ศาลคอนเฟอเรนซ์' }
  ]},
  { key:'2025-11', monthTH:'พฤศจิกายน', yearBE:2568, items:[
    { label:'System Maintenance', note:'Patch, Inventory รอบเดือน' }
  ]},
  { key:'2025-12', monthTH:'ธันวาคม',   yearBE:2568, items:[
    { label:'Report Q4', note:'สรุปงาน/หลักฐานประกอบ' }
  ]},
  { key:'2026-01', monthTH:'มกราคม',    yearBE:2569, items:[
    { label:'Improve', note:'ปรับปรุงระบบ/คู่มือ/อบรมภายใน' }
  ]},
  { key:'2026-02', monthTH:'กุมภาพันธ์',yearBE:2569, items:[
    { label:'UAT', note:'ทดสอบใช้งานจริง/เก็บ Feedback' }
  ]},
  { key:'2026-03', monthTH:'มีนาคม',     yearBE:2569, items:[
    { label:'Final Summary', note:'สรุปผลสหกิจ/ส่งรายงาน/Portfolio' }
  ]},
]

export default function Timeline() {
  const [hoverKey, setHoverKey] = useState<string | null>(null)
  const months = useMemo(()=>data,[])

  return (
    <div className="timeline-wrap" role="region" aria-label="ไทม์ไลน์การฝึกงาน มิ.ย.2568–มี.ค.2569">
      <div className="timeline-bar" aria-hidden="true" />
      <ul className="timeline-list">
        {months.map((m, idx) => (
          <li key={m.key}
              className="tl-item"
              onMouseEnter={()=>setHoverKey(m.key)}
              onMouseLeave={()=>setHoverKey(k=> k===m.key ? null : k)}
          >
            <button
              className="tl-dot"
              aria-describedby={`tip-${m.key}`}
              onFocus={()=>setHoverKey(m.key)}
              onBlur={()=>setHoverKey(k=> k===m.key ? null : k)}
            />
            <div className="tl-label">
              <div className="tl-month">{m.monthTH}</div>
              <div className="tl-year">{m.yearBE}</div>
            </div>

            {/* Tooltip */}
            <div id={`tip-${m.key}`} className={`tl-tip ${hoverKey===m.key ? 'show' : ''}`}>
              <div className="tl-tip-head">{m.monthTH} {m.yearBE}</div>
              <ul className="tl-tip-list">
                {(m.items?.length ? m.items : [{label:'—',note:'ไม่มีรายการ'}]).map((it,i)=>(
                  <li key={i}>
                    <strong>{it.label}</strong>{it.note ? ` — ${it.note}` : ''}
                  </li>
                ))}
              </ul>
            </div>

            {/* helper line height alternate */}
            <div className={`tl-spacer ${idx%2 ? 'down' : 'up'}`} aria-hidden="true" />
          </li>
        ))}
      </ul>
    </div>
  )
}
