import { Linkedin } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function SocialLinks() {
  return (
    <div className="social-links" aria-label="Social links">
      <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
        <Linkedin />
      </a>
    </div>
  );
}
