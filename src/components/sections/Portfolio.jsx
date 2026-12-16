import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { projects } from '../../data/portfolioData';
import SectionTitle from '../SectionTitle';

export default function Portfolio() {
  return (
    <section className="section" id="portfolio">
      <div className="container">
        <SectionTitle
          eyebrow="Recent work"
          title="Portfolio"
          subtitle="Selected full-stack, IoT, and web projects."
        />
        <Swiper
          className="portfolio-slider reveal"
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4200, disableOnInteraction: false, pauseOnMouseEnter: true }}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{ 640: { slidesPerView: 2 }, 900: { slidesPerView: 3 } }}
        >
          {projects.map((project, index) => (
            <SwiperSlide key={project.title}>
              <article className="project-card">
                <div className={`project-art ${project.theme}`}>
                  <div className="mock-window">
                    <div className="mock-bar"><i></i><i></i><i></i></div>
                    <div className="mock-content">
                      <span></span><span></span><span></span>
                      <b>{`0${index + 1}`}</b>
                    </div>
                  </div>
                  <span className="project-view"><ExternalLink size={19} /></span>
                </div>
                <div className="project-info">
                  <span>{project.category}</span>
                  <h3>{project.title}</h3>
                  {project.period && <small>{project.period}</small>}
                  <p>{project.description}</p>
                  {project.url ? (
                    <a href={project.url} target="_blank" rel="noreferrer" aria-label={`View ${project.title}`}>
                      <ArrowUpRight />
                    </a>
                  ) : (
                    <span className="project-unavailable" aria-label="Project link not yet provided">
                      <ArrowUpRight />
                    </span>
                  )}
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
