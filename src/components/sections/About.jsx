import { BriefcaseBusiness, CheckCircle2, Download, GraduationCap } from 'lucide-react';
import avatar from '../../assets/me.webp';
import { profile } from '../../data/portfolioData';
import SectionTitle from '../SectionTitle';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionTitle eyebrow="My introduction" title="About Me" />
        <div className="about-grid reveal">
          <div className="about-photo">
            <img src={avatar} alt="Hastings Patrick Msokera" width="800" height="800" loading="lazy" />
          </div>
          <div className="about-content">
            <div className="stats-grid">
              <div className="stat"><BriefcaseBusiness /><strong>Internship</strong><span>Business Intelligence</span></div>
              <div className="stat"><GraduationCap /><strong>Degree</strong><span>Computer Science</span></div>
              <div className="stat"><CheckCircle2 /><strong>Projects</strong><span>IoT & Web</span></div>
            </div>
            <p className="about-text">
              I am a dependable and detail-oriented graduate who works independently and collaboratively in busy environments.
              My interests include business intelligence, data analysis, full-stack development, and IoT systems.
            </p>
            <a className="button button-dark" href={profile.cv} download>
              Download CV <Download size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
