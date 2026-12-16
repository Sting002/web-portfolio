import { useState } from 'react';
import { BriefcaseBusiness, CalendarDays, GraduationCap } from 'lucide-react';
import { education, experience } from '../../data/portfolioData';
import useReveal from '../../hooks/useReveal';
import SectionTitle from '../SectionTitle';

export default function Qualification() {
  const [activeTab, setActiveTab] = useState('education');
  useReveal(activeTab);
  const items = activeTab === 'education' ? education : experience;

  return (
    <section className="section section-soft" id="qualification">
      <div className="container">
        <SectionTitle eyebrow="My personal journey" title="Qualification" />
        <div className="qualification-tabs reveal" role="tablist" aria-label="Qualification type">
          <button
            id="education-tab"
            role="tab"
            aria-selected={activeTab === 'education'}
            aria-controls="education-panel"
            className={activeTab === 'education' ? 'active' : ''}
            onClick={() => setActiveTab('education')}
          >
            <GraduationCap /> Education
          </button>
          <button
            id="experience-tab"
            role="tab"
            aria-selected={activeTab === 'experience'}
            aria-controls="experience-panel"
            className={activeTab === 'experience' ? 'active' : ''}
            onClick={() => setActiveTab('experience')}
          >
            <BriefcaseBusiness /> Experience
          </button>
        </div>
        <div
          className="timeline"
          key={activeTab}
          role="tabpanel"
          id={activeTab === 'education' ? 'education-panel' : 'experience-panel'}
          aria-labelledby={activeTab === 'education' ? 'education-tab' : 'experience-tab'}
        >
          {items.map((item, index) => (
            <article
              className={`timeline-item reveal ${index % 2 ? 'right' : ''}`}
              style={{ '--reveal-delay': `${index * 110}ms` }}
              key={`${activeTab}-${item.title}`}
            >
              <div className="timeline-dot"></div>
              <div className="timeline-card">
                <h3>{item.title}</h3>
                <p className="timeline-place">{item.place}</p>
                <p>{item.detail}</p>
                <span><CalendarDays size={14} />{item.period}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
