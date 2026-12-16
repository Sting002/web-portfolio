import { ArrowDown, Send } from 'lucide-react';
import avatar from '../../assets/me.webp';
import { profile } from '../../data/portfolioData';
import SocialLinks from '../SocialLinks';

export default function Home() {
  return (
    <section className="home section" id="home">
      <div className="container home-grid">
        <div className="home-social"><SocialLinks /></div>
        <div className="home-copy">
          <h1>{profile.name}<span className="wave">✋</span></h1>
          <div className="role-line"><span></span>{profile.role}</div>
          <p>{profile.intro}</p>
          <a className="button button-dark" href="#contact">Say Hello <Send size={15} /></a>
          <a className="scroll-link" href="#about"><span className="mouse-icon"></span> Scroll down <ArrowDown size={14} /></a>
        </div>
        <div className="home-image-wrap">
          <div className="image-orbit"></div>
          <img className="home-image" src={avatar} alt="Hastings Patrick Msokera" width="800" height="800" fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}
