import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Database, Code2, Cpu, X } from 'lucide-react';
import { services } from '../../data/portfolioData';
import SectionTitle from '../SectionTitle';

function ServiceModal({ service, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!service) return undefined;
    const previousFocus = document.activeElement;
    dialogRef.current?.querySelector('button')?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;

      const focusable = dialogRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      previousFocus?.focus();
    };
  }, [service, onClose]);

  if (!service) return null;
  const icons = [<Database />, <CheckCircle2 />, <Cpu />];
  const iconIndex = services.indexOf(service);

  return (
    <div
      className="service-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div
        ref={dialogRef}
        className="service-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-modal-title"
      >
        <button className="modal-close" onClick={onClose} aria-label="Close details"><X /></button>
        <div className="modal-icon">{icons[iconIndex] || <Code2 />}</div>
        <h3 id="service-modal-title">{service.title}</h3>
        <p>{service.modalIntro || service.description}</p>
        <ul>
          {(service.details || []).map((detail) => (
            <li key={detail}><CheckCircle2 size={16} />{detail}</li>
          ))}
        </ul>
        <a className="button button-dark" href="#contact" onClick={onClose}>Contact me <ArrowUpRight size={15} /></a>
      </div>
    </div>
  );
}

export default function Services() {
  const [selected, setSelected] = useState(null);
  const icons = [<Database />, <CheckCircle2 />, <Cpu />];

  return (
    <section className="section" id="services">
      <div className="container">
        <SectionTitle eyebrow="What I offer" title="Services" />
        <div className="services-grid">
          {services.map((service, index) => (
            <article className="service-card reveal" style={{ '--reveal-delay': `${index * 120}ms` }} key={service.title}>
              <div className="service-icon">{icons[index] || <Code2 />}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <button className="text-link service-more" onClick={() => setSelected(service)}>
                View More <ArrowUpRight size={16} />
              </button>
            </article>
          ))}
        </div>
      </div>
      <ServiceModal service={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
