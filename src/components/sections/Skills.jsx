import { CheckCircle2 } from 'lucide-react';
import { skills } from '../../data/portfolioData';
import SectionTitle from '../SectionTitle';

export default function Skills() {
  return (
    <section className="section section-soft" id="skills">
      <div className="container">
        <SectionTitle eyebrow="My abilities" title="Skills" subtitle="Tools and technologies used for analysis, reporting, and development." />
        <div className="skills-grid">
          {skills.map((group, index) => (
            <article className="skill-card reveal" style={{ '--reveal-delay': `${index * 100}ms` }} key={group.title}>
              <h3>{group.title}</h3>
              <div className="skill-list">
                {group.items.map(([name]) => (
                  <div className="skill-item" key={name}>
                    <CheckCircle2 size={16} />
                    <div><strong>{name}</strong></div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
