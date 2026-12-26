import logo from './assets/Logo 3.svg';
import { useState, useEffect } from 'react';

function smoothScrollTo(targetId, duration = 2200) {
  const target = document.getElementById(targetId);
  if (!target) return;
  const start = window.scrollY;
  const end = target.getBoundingClientRect().top + window.scrollY;
  const distance = end - start;
  let startTime = null;

  function easeInOut(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  }

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, start + distance * easeInOut(progress));
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

export default function Navbar({ contactData }) {
  const phone = contactData?.phone?.trim() ?? '';
  const contactHref = phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : '#contact';
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuClosing, setMenuClosing] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const [scrolled, setScrolled] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  const closeMenu = () => {
    setMenuClosing(true);
    setTimeout(() => {
      setMenuOpen(false);
      setMenuClosing(false);
    }, 250);
  };

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 50);
      if (isMobile) {
        setNavHidden(currentY > lastScrollY && currentY > 80);
      }
      setLastScrollY(currentY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobile, lastScrollY]);

  return (
    <nav style={{ backgroundColor: 'transparent', width: '100%', boxSizing: 'border-box', position: 'sticky', top: 0, zIndex: 1000, transform: navHidden && isMobile ? 'translateY(-100%)' : 'translateY(0)', transition: 'transform 0.3s ease' }}>
      {/* Main bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: scrolled && !isMobile ? '0.1rem 2.5rem' : '0.4rem 2.5rem', boxSizing: 'border-box', backgroundColor: '#C9A87C', transition: 'padding 0.3s ease' }}>

        {/* Logo */}
        <a href="#" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img src={logo} alt="American Home Overhead Doors Logo" style={{ height: scrolled && !isMobile ? '2rem' : '3.5rem', width: 'auto', transition: 'height 0.3s ease' }} />
        </a>

        {/* Desktop Links */}
        {!isMobile && (
          <div style={{ display: 'flex', gap: '4rem', alignItems: 'center' }}>
            <a onClick={e => { e.preventDefault(); smoothScrollTo('about'); }} href="#about" style={{ color: '#002F49', fontFamily: 'Alexandria, sans-serif', fontWeight: 'bold', fontSize: '1.125rem', textDecoration: 'none', letterSpacing: '0.05em', cursor: 'pointer' }}>About Us</a>
            <a onClick={e => { e.preventDefault(); smoothScrollTo('services'); }} href="#services" style={{ color: '#002F49', fontFamily: 'Alexandria, sans-serif', fontWeight: 'bold', fontSize: '1.125rem', textDecoration: 'none', letterSpacing: '0.05em', cursor: 'pointer' }}>Services</a>
            <a onClick={e => { e.preventDefault(); smoothScrollTo('gallery'); }} href="#gallery" style={{ color: '#002F49', fontFamily: 'Alexandria, sans-serif', fontWeight: 'bold', fontSize: '1.125rem', textDecoration: 'none', letterSpacing: '0.05em', cursor: 'pointer' }}>Our Work</a>
          </div>
        )}

        {/* Desktop Contact Button */}
        {!isMobile && (
          <a
            href={contactHref}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => { setHovered(false); setClicked(false); }}
            onMouseDown={() => setClicked(true)}
            onMouseUp={() => setClicked(false)}
            style={{
              backgroundColor: '#002F49',
              color: '#D8263E',
              fontFamily: 'Karantina, cursive',
              padding: scrolled ? '0.5rem 1.5rem' : '1rem 2rem',
              fontSize: scrolled ? '1.25rem' : '1.875rem',
              fontWeight: 'bold',
              letterSpacing: '0.05em',
              borderRadius: '0.5rem',
              textDecoration: 'none',
              display: 'inline-block',
              transform: hovered ? 'scale(1.1)' : 'scale(1)',
              opacity: clicked ? 0.6 : 1,
              margin: scrolled ? '0' : '0.5rem 0',
              transition: 'transform 0.15s ease, opacity 0.1s ease, padding 0.3s ease, font-size 0.3s ease',
            }}
          >
            Contact
          </a>
        )}

        {/* Hamburger — mobile only */}
        {isMobile && (
          <button
            onClick={() => { menuOpen ? closeMenu() : setMenuOpen(true); }}
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '5px', padding: '4px' }}
            aria-label="Toggle menu"
          >
            <span style={{ display: 'block', width: '28px', height: '3px', backgroundColor: '#002F49', borderRadius: '2px', transition: 'all 0.3s ease', transform: menuOpen ? 'translateY(8px) rotate(45deg)' : 'none' }} />
            <span style={{ display: 'block', width: '28px', height: '3px', backgroundColor: '#002F49', borderRadius: '2px', transition: 'all 0.3s ease', opacity: menuOpen ? 0 : 1 }} />
            <span style={{ display: 'block', width: '28px', height: '3px', backgroundColor: '#002F49', borderRadius: '2px', transition: 'all 0.3s ease', transform: menuOpen ? 'translateY(-8px) rotate(-45deg)' : 'none' }} />
          </button>
        )}
      </div>

      {/* Mobile Dropdown */}
      {isMobile && menuOpen && (
        <div className={menuClosing ? 'mobile-menu-closing' : 'mobile-menu'} style={{ position: 'absolute', left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', padding: '1.5rem 2rem', backgroundColor: 'rgba(201, 168, 124, 0.8)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', borderRadius: '0 0 1.5rem 1.5rem', overflow: 'hidden', zIndex: 999 }}>
          <a href="#about" onClick={() => { smoothScrollTo('about'); closeMenu(); }} style={{ color: '#002F49', fontFamily: 'Alexandria, sans-serif', fontWeight: 'bold', fontSize: '1.25rem', textDecoration: 'none', letterSpacing: '0.05em' }}>About Us</a>
          <a href="#services" onClick={() => { smoothScrollTo('services'); closeMenu(); }} style={{ color: '#002F49', fontFamily: 'Alexandria, sans-serif', fontWeight: 'bold', fontSize: '1.25rem', textDecoration: 'none', letterSpacing: '0.05em' }}>Services</a>
          <a href="#gallery" onClick={() => { smoothScrollTo('gallery'); closeMenu(); }} style={{ color: '#002F49', fontFamily: 'Alexandria, sans-serif', fontWeight: 'bold', fontSize: '1.25rem', textDecoration: 'none', letterSpacing: '0.05em' }}>Our Work</a>
          <a
            href={contactHref}
            onClick={closeMenu}
            style={{
              backgroundColor: '#002F49',
              color: '#D8263E',
              fontFamily: 'Karantina, cursive',
              padding: '0.75rem 2.5rem',
              fontSize: '1.75rem',
              fontWeight: 'bold',
              borderRadius: '0.5rem',
              textDecoration: 'none',
              display: 'inline-block',
              letterSpacing: '0.05em',
            }}
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
