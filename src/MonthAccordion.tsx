import React from 'react'
import type { Month } from './data'

export default function MonthAccordion({ months }: { months: Month[] }) {
  return (
    <div className="month-accordion">
      {months.map((m) => (
        <details key={m.nameTh} className="month-item">
          <summary className="month-head">
            <span className="m-th">{m.nameTh}</span>
            <span className="m-en">{m.nameEn}</span>
          </summary>

          <div className="weeks grid-2">
            {m.weeks.map((w) => (
              <article key={w.week} className="card week-card">
                {/* รูป: ใส่คลาสเฉพาะเพื่อคุมขนาดแน่ๆ */}
                {w.image && (
                  <img
                    className="week-image"
                    src={w.image.startsWith('/') ? w.image : `/${w.image}`}
                    alt={w.title}
                    loading="lazy"
                  />
                )}

                <h4 style={{ marginTop: 6 }}>{w.week} · {w.title}</h4>
                <ul style={{ marginTop: 6 }}>
                  {w.tasks.map((t, i) => <li key={i}>{t}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </details>
      ))}
    </div>
  )
}
