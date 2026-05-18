import React, { useEffect } from 'react'

export default function Navbar() {
  useEffect(() => {
    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>('.menu a[href^="#"]')
    )
    const secs = links
      .map(a => document.querySelector<HTMLElement>(a.getAttribute('href')!))
      .filter(Boolean) as HTMLElement[]

    function onScroll() {
      if (!secs.length) return
      let idx = secs.findIndex((s, i) => {
        const top = s.getBoundingClientRect().top - 120
        const nextTop = secs[i + 1]?.getBoundingClientRect().top ?? Infinity
        return top <= 0 && nextTop > 0
      })
      if (idx === -1) idx = 0
      links.forEach((a, i) => a.classList.toggle('active', i === idx))
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme')
    const next = cur === 'light' ? null : 'light'
    if (next) document.documentElement.setAttribute('data-theme', next)
    else document.documentElement.removeAttribute('data-theme')
    localStorage.setItem(
      'theme',
      document.documentElement.getAttribute('data-theme') || 'dark'
    )
  }

  return (
    <div className="navbar">
      <div className="inner container">
        <div className="brand">
          {/* ใส่โลโก้จริงของเธอ: วางไฟล์ไว้ที่ public/images/kmutnb-logo.png */}
          <img src="/images/favicon.png" alt="KMUTNB" />
          <span>Report Internship</span>
        </div>
        <nav className="menu">
          <a href="#home">เมนูหลัก</a>
          <a href="#about">ประวัติและข้อมูลสถานประกอบการ</a>
          <a href="#about2">โครงสร้างการบริหาร</a>
          <a href="#org">บันทึกการปฏิบัติงานสหกิจศึกษา</a>
          <button className="theme" onClick={toggleTheme} aria-label="สลับโหมด">🌗</button>
        </nav>
      </div>
    </div>
  )
}
