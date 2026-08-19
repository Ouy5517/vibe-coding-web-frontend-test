import { Play } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Logo } from './components/Logo';
import { Reveal } from './components/Reveal';
import { SectionEyebrow } from './components/SectionEyebrow';
import { SiteHeader } from './components/SiteHeader';
import { VideoBackground } from './components/VideoBackground';
import { featuredProject, projectCopy, projects } from './siteContent';
import { getAdjacentSectionIndex, getSectionVideoSegment } from './sectionTimeline';

const sectionIds = ['hero', 'services', 'archive', 'contact'] as const;
const contactHref = 'mailto:hello@adamroberts.design?subject=Schedule%20a%20call';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const [videoSegment, setVideoSegment] = useState({ fromTime: 0, toTime: 0, id: 0 });
  const activeSectionRef = useRef(0);
  const hasSyncedInitialHash = useRef(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const transitionTo = useCallback((requestedIndex: number) => {
    const currentIndex = activeSectionRef.current;
    const nextIndex = Math.min(sectionIds.length - 1, Math.max(0, requestedIndex));
    if (nextIndex === currentIndex) return;

    activeSectionRef.current = nextIndex;
    setActiveSection(nextIndex);
    setVideoSegment((previous) => ({
      ...getSectionVideoSegment(currentIndex, nextIndex),
      id: previous.id + 1,
    }));
    window.history.replaceState(null, '', '#' + sectionIds[nextIndex]);
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const targetIndex = sectionIds.indexOf(window.location.hash.slice(1) as (typeof sectionIds)[number]);
      if (targetIndex < 0) {
        hasSyncedInitialHash.current = true;
        return;
      }

      if (!hasSyncedInitialHash.current) {
        activeSectionRef.current = targetIndex;
        setActiveSection(targetIndex);
        setVideoSegment((previous) => ({
          ...getSectionVideoSegment(targetIndex, targetIndex),
          id: previous.id + 1,
        }));
        hasSyncedInitialHash.current = true;
        return;
      }

      transitionTo(targetIndex);
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [transitionTo]);

  useEffect(() => {
    let locked = false;
    let unlockTimer: number | undefined;
    let touchStartY = 0;

    const transitionBy = (delta: number) => {
      if (locked || Math.abs(delta) < 6) return;
      const nextIndex = getAdjacentSectionIndex(activeSectionRef.current, delta, sectionIds.length);
      if (nextIndex === activeSectionRef.current) return;

      locked = true;
      transitionTo(nextIndex);
      window.clearTimeout(unlockTimer);
      unlockTimer = window.setTimeout(() => {
        locked = false;
      }, 2080);
    };

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaY) < 6) return;
      event.preventDefault();
      transitionBy(event.deltaY);
    };

    const handleTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? 0;
    };

    const handleTouchEnd = (event: TouchEvent) => {
      const endY = event.changedTouches[0]?.clientY ?? touchStartY;
      const delta = touchStartY - endY;
      if (Math.abs(delta) >= 44) transitionBy(delta);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      window.clearTimeout(unlockTimer);
    };
  }, [transitionTo]);

  const playShowreel = () => transitionTo(sectionIds.length - 1);
  const panelClass = (index: number, baseClass: string) => baseClass + ' section-panel ' + (activeSection === index ? 'is-active' : '');

  return (
    <div className="app-shell">
      <VideoBackground segment={videoSegment} />
      <SiteHeader menuOpen={menuOpen} onMenuClose={closeMenu} onMenuToggle={() => setMenuOpen((open) => !open)} />

      <main className="page-content" aria-live="polite">
        <section id="hero" aria-hidden={activeSection !== 0} className={panelClass(0, 'hero-section section-padding')}>
          <div className="hero-meta-grid">
            <Reveal className="meta-block">
              <h2>
                ADAM
                <span className="font-pixel meta-display">ROBERTS</span>
              </h2>
              <span className="meta-asterisk">*</span>
              <p className="font-pixel meta-blurb">{projectCopy.hero.brandNote}</p>
            </Reveal>

            <Reveal className="meta-block meta-block--align-right" delay={80}>
              <h2>
                DESIGN &amp;
                <span className="font-pixel meta-display">ENGINEERING</span>
              </h2>
            </Reveal>

            <Reveal className="meta-block" delay={160}>
              <SectionEyebrow>我的方向</SectionEyebrow>
              <p className="meta-copy">{projectCopy.hero.whatIDo}</p>
            </Reveal>

            <Reveal className="meta-block meta-block--align-right" delay={240}>
              <SectionEyebrow>项目领域</SectionEyebrow>
              <ul className="service-list">
                {projectCopy.hero.fields.map((field) => <li key={field}>{field}</li>)}
              </ul>
            </Reveal>
          </div>

          <div className="hero-lower-grid">
            <Reveal className="hero-copy" delay={120}>
              <h1>
                {projectCopy.hero.title[0]}<br />
                <span className="font-pixel hero-pixel-word">{projectCopy.hero.title[1]}</span><br />
                {projectCopy.hero.title[2]}
              </h1>
            </Reveal>

            <Reveal className="hero-actions" delay={220}>
              <button className="showreel-button" onClick={playShowreel} type="button">
                <Play fill="currentColor" size={14} strokeWidth={1.5} />
                <span>播放影像</span>
              </button>
              <div className="awards-row" aria-label="Awards">
                <div className="award-chip"><strong>FWA</strong><span>x1</span></div>
                <div className="award-chip"><strong className="award-w">W.</strong><span>x7</span></div>
                <div className="award-chip"><strong className="award-css">CSSDesignAwards</strong><span>x22</span></div>
              </div>
            </Reveal>
          </div>

          <div className="footer-strip">
            <span>开放品牌合作、短期委托或长期协作。 <a href={contactHref}>预约一次通话</a></span>
            <span>4 个项目 - 设计、代码与实验持续记录中</span>
          </div>
        </section>

        <section id="services" aria-hidden={activeSection !== 1} className={panelClass(1, 'services-section section-padding')}>
          <Reveal className="section-heading-block">
            <SectionEyebrow tone="accent">{projectCopy.latest.eyebrow}</SectionEyebrow>
            <h2 className="section-title">{projectCopy.latest.title}</h2>
          </Reveal>

          <div className="featured-project-grid">
            <Reveal className="section-note" delay={100}>
              <span className="section-index">01</span>
              <span className="font-pixel">FEATURED PROJECT</span>
              <span>{featuredProject.year}</span>
            </Reveal>

            <Reveal className="featured-project" delay={180}>
              <div className="project-meta-line">
                <span className="font-pixel">{featuredProject.discipline}</span>
                <span>{featuredProject.status}</span>
              </div>
              <h3 className="featured-project__title">{featuredProject.title}</h3>
              <p className="featured-project__description">{featuredProject.description}</p>
              <a className="text-link" href="#archive">
                {projectCopy.latest.linkLabel} <span aria-hidden="true">-&gt;</span>
              </a>
            </Reveal>
          </div>
        </section>

        <section id="archive" aria-hidden={activeSection !== 2} className={panelClass(2, 'archive-section section-padding')}>
          <Reveal className="archive-header">
            <SectionEyebrow tone="accent">{projectCopy.index.eyebrow}</SectionEyebrow>
            <div className="archive-heading-row">
              <h2 className="section-title">
                {projectCopy.index.title}<br />
                <span className="font-pixel">PROJECT INDEX</span>
              </h2>
              <p className="archive-intro">{projectCopy.index.intro}</p>
            </div>
          </Reveal>

          <div className="project-index-list" aria-label="项目索引">
            {projects.map((project, index) => (
              <Reveal className="project-row" delay={index * 70} key={project.id}>
                <span className="project-row__number">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="project-row__title">{project.title}</h3>
                <span className="project-row__discipline">{project.discipline}</span>
                <span className="project-row__year">{project.year}</span>
                <span className="project-row__status">{project.status}</span>
                <p className="project-row__description">{project.description}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="archive-footer" delay={250}>
            <span className="font-pixel">{projectCopy.index.footer}</span>
            <span>{projectCopy.index.footerNote}</span>
            <a href="#contact">{projectCopy.index.linkLabel} <span aria-hidden="true">-&gt;</span></a>
          </Reveal>
        </section>

        <section id="contact" aria-hidden={activeSection !== 3} className={panelClass(3, 'contact-section section-padding')}>
          <Reveal className="contact-mark" delay={60}>
            <Logo size={44} />
          </Reveal>
          <Reveal className="contact-main" delay={120}>
            <SectionEyebrow tone="accent">{projectCopy.contact.eyebrow}</SectionEyebrow>
            <h2 className="contact-title">{projectCopy.contact.title}</h2>
            <p className="contact-copy">{projectCopy.contact.description}</p>
            <a className="contact-link" href={contactHref}>
              {projectCopy.contact.linkLabel} <span aria-hidden="true">-&gt;</span>
            </a>
          </Reveal>
          <Reveal className="contact-footer" delay={220}>
            <span>Adam Roberts - Design &amp; Engineering</span>
            <span>4 个项目 - 设计、代码与实验持续记录中</span>
            <span>滑轮切换 / 反向播放</span>
          </Reveal>
        </section>
      </main>
    </div>
  );
}

export default App;
