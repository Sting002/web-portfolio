import { Award } from 'lucide-react';
import SectionTitle from '../SectionTitle';

const achievements = [
  'First Malawian and only international student in the 2023–2024 Africa University Student Representative Council.',
  'First and currently the only male Malawian to be chosen as an Africa University Sub-Warden.',
  'First Malawian enrolled in the Bachelor of Science Honours in Computer Science programme at Africa University.',
];

export default function Achievements() {
  return (
    <section className="section" id="achievements">
      <div className="container">
        <SectionTitle eyebrow="Recognition" title="Achievements" />
        <div className="achievements-grid">
          {achievements.map((achievement) => (
            <article className="achievement-card reveal" key={achievement}>
              <Award aria-hidden="true" />
              <p>{achievement}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
