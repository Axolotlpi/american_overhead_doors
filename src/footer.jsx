import logo from './assets/Logo 3.svg';

export default function Footer({ contactData }) {
  const phone = contactData?.phone?.trim() ?? '';
  const email = contactData?.email?.trim() ?? '';
  return (
    <footer
      id="contact"
      className="site-footer"
      style={{
        backgroundColor: '#CDB895',
        padding: '1.25rem 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
      }}
    >
      {/* Logo */}
      <div style={{ flexShrink: 0 }}>
        <img
          src={logo}
          alt="American Home Overhead Doors Logo"
          style={{ height: '3rem', width: 'auto' }}
        />
      </div>

      {/* Copyright */}
      <div style={{ textAlign: 'center', flex: '1 1 auto' }}>
        <p
          style={{
            fontFamily: 'Alexandria, sans-serif',
            color: '#002F49',
            fontWeight: 700,
            fontSize: 'clamp(0.75rem, 2vw, 1.1rem)',
            margin: 0,
            textTransform: 'uppercase',
          }}
        >
          &copy; {new Date().getFullYear()} American Home Overhead Doors
        </p>
        <p
          style={{
            fontFamily: 'Alexandria, sans-serif',
            color: '#002F49',
            fontSize: 'clamp(0.65rem, 1.5vw, 0.95rem)',
            margin: '0.15rem 0 0 0',
          }}
        >
          All rights reserved.
        </p>
      </div>

      {/* Contact + CMS link */}
      <div className="footer-contact" style={{ textAlign: 'right', flexShrink: 0 }}>
        <p
          style={{
            fontFamily: 'Alexandria, sans-serif',
            color: '#002F49',
            fontWeight: 700,
            fontSize: 'clamp(0.75rem, 1.5vw, 1rem)',
            margin: 0,
          }}
        >
          {phone && <>P: <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} style={{ color: 'inherit' }}>{phone}</a></>}
        </p>
        <p
          style={{
            fontFamily: 'Alexandria, sans-serif',
            color: '#002F49',
            fontWeight: 700,
            fontSize: 'clamp(0.75rem, 1.5vw, 1rem)',
            margin: '0.15rem 0 0 0',
          }}
        >
          {email && <>E: <a href={`mailto:${email}`} style={{ color: 'inherit' }}>{email}</a></>}
        </p>
        <a
          href="https://american-ovh-doors.sanity.studio/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: 'Alexandria, sans-serif',
            color: '#D8263E',
            fontSize: 'clamp(0.6rem, 1.2vw, 0.8rem)',
            marginTop: '0.35rem',
            display: 'inline-block',
            textDecoration: 'underline',
          }}
        >
          Manage Content (CMS)
        </a>
      </div>
    </footer>
  );
}
