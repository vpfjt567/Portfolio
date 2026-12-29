import { useEffect, useRef, useState } from "react";

function SectionTitle({ label, title }) {
  return <header className="pd-section-title"><span>{label}</span><h2>{title}</h2></header>;
}

function Card({ children, className = "", style, ...props }) {
  return <article className={`pd-card ${className}`} style={style} {...props}>{children}</article>;
}

function Tag({ children }) {
  return <span className="pd-tag">{children}</span>;
}

function useScrollProgress(ref, mode = "section") {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const progress = mode === "page"
        ? -rect.top / Math.max(1, rect.height - window.innerHeight)
        : (window.innerHeight * 0.85 - rect.top) / Math.max(1, rect.height);
      el.style.setProperty("--progress", String(Math.max(0, Math.min(1, progress))));
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    observer?.observe(el);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer?.disconnect();
    };
  }, [ref, mode]);
}

function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.add("pd-visible");
        observer.disconnect();
      }
    }, { threshold: 0.05 });
    el.classList.add("pd-reveal");
    observer.observe(el);
    return () => { observer.disconnect(); el.classList.remove("pd-reveal", "pd-visible"); };
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}

function Flow({ steps }) {
  const ref = useRef(null);
  useScrollProgress(ref);
  return <Reveal><section className="pd-section">
    <SectionTitle label="SERVICE FLOW" title="서비스 흐름"/>
    <div className="pd-flow" ref={ref}>
      <ol>{steps.map((step, i) => <li key={i}><span className="pd-flow-number">{String(i+1).padStart(2, "0")}</span><b>{typeof step === "string" ? step : step.label}</b></li>)}</ol>
    </div>
  </section></Reveal>;
}

function Contributions({ items }) {
  const ref = useRef(null);
  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const cards = [...list.children];
    const check = () => {
      const enabled = window.innerWidth > 900 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        && cards.every((card, i) => card.offsetHeight + 80 + Math.min(i, 5) * 12 < window.innerHeight);
      list.classList.toggle("pd-stack-enabled", enabled);
    };
    check();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(check) : null;
    cards.forEach(card => observer?.observe(card));
    window.addEventListener("resize", check);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    media.addEventListener("change", check);
    return () => { observer?.disconnect(); window.removeEventListener("resize", check); media.removeEventListener("change", check); };
  }, []);
  return <section className="pd-section">
    <SectionTitle label="MY CONTRIBUTION" title="주요 기여"/>
    <div className="pd-contributions" ref={ref}>{items.map((item, i) => <Card key={i} style={{ "--index": Math.min(i, 5) }}>
      <span className="pd-card-number">{String(i+1).padStart(2, "0")}</span><h3>{item}</h3>
    </Card>)}</div>
  </section>;
}

function Gallery({ images }) {
  const [index, setIndex] = useState(0);
  const touch = useRef(null);
  const move = delta => setIndex(i => Math.max(0, Math.min(images.length - 1, i + delta)));
  const onKeyDown = e => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      move(e.key === "ArrowLeft" ? -1 : 1);
    }
  };
  const current = images[index];
  if (!current) return null;
  return <Reveal><section className="pd-section pd-gallery" tabIndex={0} aria-label="화면 갤러리" onKeyDown={onKeyDown}
    onTouchStart={e => { touch.current = e.touches[0].clientX; }}
    onTouchEnd={e => {
      if (touch.current === null) return;
      const delta = e.changedTouches[0].clientX - touch.current;
      if (Math.abs(delta) > 45) move(delta > 0 ? -1 : 1);
      touch.current = null;
    }}>
    <SectionTitle label="GALLERY" title="화면 갤러리"/>
    <figure><img src={current.image} alt={current.caption || "프로젝트 화면"}/>
      {current.caption && <figcaption aria-live="polite">{current.caption}</figcaption>}</figure>
    {images.length > 1 && <div className="pd-gallery-controls">
      <button onClick={() => move(-1)} disabled={index === 0} aria-label="이전 화면">←</button>
      <span aria-live="polite">{index + 1} / {images.length}</span>
      <button onClick={() => move(1)} disabled={index === images.length - 1} aria-label="다음 화면">→</button>
    </div>}
  </section></Reveal>;
}

function Outcome({ insight, highlight }) {
  const parts = highlight && insight.includes(highlight) ? insight.split(highlight) : null;
  return <Reveal><section className="pd-outcome">
    <span className="pd-label">OUTCOME &amp; INSIGHT</span>
    <p>{parts?.length === 2 ? <>{parts[0]}<mark>{highlight}</mark>{parts[1]}</> : insight}</p>
  </section></Reveal>;
}

export default function ProjectDetail({ project, image, previous, next, back, openProject }) {
  const pageRef = useRef(null);
  useScrollProgress(pageRef, "page");
  const heroImage = project.heroImage || image;
  const overview = [
    ...(project.summary ? [{ title: "프로젝트 개요", text: project.summary }] : []),
    ...(project.role ? [{ title: "담당 역할", text: project.role }] : []),
    ...(project.category ? [{ title: "프로젝트 분야", text: project.category }] : []),
    ...(project.overview || [])
  ].filter(item => item?.text);
  const flow = (project.flow || []).filter(Boolean);
  const gallery = (project.gallery || []).filter(item => item?.image);
  const technologies = Array.isArray(project.stack) ? project.stack : (project.stack || "").split(" · ").filter(Boolean);
  return <main className="pd-page" ref={pageRef}>
    <div className="pd-progress" aria-hidden="true"/>
    <section className="pd-hero">
      <div className="pd-container">
        <button className="pd-back" onClick={back}>← ALL PROJECTS</button>
        <span className="pd-label">{project.number} / {project.category}</span>
        <h1>{project.name}</h1>
        <p className="pd-slogan">{project.title}</p>
        {project.role && <div className="pd-role"><span>MY ROLE</span><b>{project.role}</b></div>}
        {heroImage && <div className="pd-hero-image">
          <div className="pd-browser" aria-hidden="true"><i/><i/><i/><span>{project.name}</span></div>
          <img src={heroImage} alt={`${project.name} 서비스 화면`}/>
        </div>}
      </div>
    </section>
    <div className="pd-container pd-body">
      {!!overview.length && <Reveal><section className="pd-section">
        <SectionTitle label="OVERVIEW" title="프로젝트 개요"/>
        <div className="pd-bento">{overview.map((item, i) => <Card key={i}><h3>{item.title}</h3><p>{item.text}</p></Card>)}</div>
      </section></Reveal>}
      {!!flow.length && <Flow steps={flow}/>}
      {!!project.contribution?.length && <Contributions items={project.contribution}/>}
      {!!gallery.length && <Gallery key={project.id} images={gallery}/>}
      {!!technologies.length && <Reveal><section className="pd-section">
        <SectionTitle label="TECHNOLOGY" title="사용 기술"/>
        <Card><div className="pd-tags">{technologies.map(tag => <Tag key={tag}>{tag}</Tag>)}</div></Card>
      </section></Reveal>}
      {project.insight && <Outcome insight={project.insight} highlight={project.highlight}/>}
      {previous && <button className="pd-previous" onClick={() => openProject(previous)}>← 이전 프로젝트 / {previous.name}</button>}
    </div>
    {next && <button className="pd-next" onClick={() => openProject(next)}>
      <span>NEXT PROJECT</span><strong>{next.name}</strong><span aria-hidden="true">↗</span>
    </button>}
  </main>;
}
