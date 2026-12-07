import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems } from '../data/navigation';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="container nav-wrap">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>HM<span>.</span></a>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="primary-navigation" className={open ? 'nav open' : 'nav'}>
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)}>
              {item}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
