import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../Home-css/Navbar.css';
import logo from '../../../../public/logo.png';

function Navbar() {
  const [open, setOpen] = useState(false);
  const toggleMenu = () => setOpen(prev => !prev);

  return (
    <header className={`rr-nav ${open ? 'open' : ''}`}>
      <div className="rr-container">
        {/* --- شعار الموقع --- */}
        <div className="nav-brand">
          <div className="brand-logo">
            <img src={logo} alt="RR English logo" width="48" height="48" loading="lazy" />
          </div>
          <div className="brand-text">
            <h1>RR ENGLISH</h1>
            <p className="brand-sub">المعلومة بلغتنا - بالداريجة</p>
          </div>
        </div>

        {/* --- روابط التنقل --- */}
        <nav className="nav-links" aria-label="روابط الموقع">
          <Link className="nav-link" to="/">🏠 الرئيسية</Link>
          <Link className="nav-link" to="/vocabulary">📘 المفردات</Link>
          <Link className="nav-link" to="/reading">📖 القراءة</Link>
          <Link className="nav-link" to="/listening">🎧 الاستماع</Link>
          <Link className="nav-link" to="/writing">✍️ الكتابة</Link>
          <Link className="nav-link" to="/grammar">⚙️ القواعد</Link>
        </nav>

        {/* --- زر القائمة للهاتف --- */}
        <button
          className="nav-toggle"
          aria-label="قائمة"
          aria-expanded={open}
          onClick={toggleMenu}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
