import { profile } from '../data/portfolioData';
import SocialLinks from './SocialLinks';
import { navItems } from '../data/navigation';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <a className="footer-brand" href="#home">{profile.name}<span>.</span></a>
        <p>{profile.role}</p>
        <div className="footer-nav">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>
          ))}
        </div>
        <SocialLinks />
        <small>© {new Date().getFullYear()} {profile.name}. All rights reserved.</small>
      </div>
    </footer>
  );
}
