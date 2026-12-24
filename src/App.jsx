import { useState } from "react";

const projects = [
  {
    id: "drawry", number: "01", name: "Drawry", category: "AI SERVICE PLANNING",
    title: "일상의 기록을 개인화된 시각 경험으로",
    summary: "LLM이 일기를 분석하고 개인화된 일러스트와 주간 4컷 만화를 생성하는 AI 그림 일기 서비스.",
    role: "LLM 및 AI 기능 기획·개발",
    contribution: ["일기 분석 및 핵심 키워드 추출 프롬프트 설계", "원문에 없는 사건이나 감정이 생성되지 않도록 제약 조건 설계", "사용자 선택 그림체를 반영한 이미지 생성 프롬프트 구성", "주간 일기 분석과 4개 장면 스토리 구성", "Backend·Frontend API 연동 및 예외 처리"],
    insight: "생성형 AI의 가능성을 사용자에게 의미 있는 경험으로 연결하려면 모델의 출력뿐 아니라 입력 데이터의 맥락과 결과의 일관성까지 설계해야 한다는 점을 배웠습니다.",
    stack: "Python · FastAPI · React · OpenAI API · Cloudflare Workers AI · Supabase"
  },
  {
    id: "5tory", number: "02", name: "5tory", category: "DIGITAL SERVICE",
    title: "콘텐츠 생성부터 상호작용까지 연결하는 SNS",
    summary: "사용자가 게시물과 짧은 영상 콘텐츠를 공유하고 서로 반응할 수 있도록 구성한 SNS 프로젝트.",
    role: "Reels Feature Development",
    contribution: ["릴스 영상 업로드 기능 구현", "썸네일 및 영상 설명 정보 관리", "업로드된 영상 재생 기능 구현", "좋아요 및 댓글 기능 구현", "담당 기능에 필요한 데이터베이스 및 프론트엔드 작업"],
    insight: "사용자가 경험하는 화면뿐 아니라 기능을 뒷받침하는 데이터 구조까지 이해해야 서비스의 전체 흐름을 설계할 수 있다는 점을 경험했습니다. 기능을 더 깊이 이해하기 위해 직접 릴스 콘텐츠를 제작해 이용 흐름도 살펴봤습니다.",
    stack: "Python · Flask · SQLAlchemy · SQLite · JavaScript"
  },
  {
    id: "skin", number: "03", name: "AI Skin Analysis", category: "AI & DATA",
    title: "이미지 데이터에서 분류 가능성을 탐색하다",
    summary: "ResNet 기반 이미지 분류 모델을 학습하고 성능을 분석·개선한 AI 프로젝트.",
    role: "데이터 수집 및 처리 · 모델 학습 · 성능 분석·개선 · 서비스 기획",
    contribution: ["이미지 데이터 수집 및 처리", "ResNet 기반 이미지 분류 모델 학습", "학습 과정과 모델 성능 분석", "실험 결과를 바탕으로 모델 개선 방향 탐색", "분석 기술을 서비스 흐름으로 연결하는 방향 검토"],
    insight: "AI 기술을 서비스에 활용하려면 모델을 실행하는 것에 그치지 않고, 데이터와 학습 결과를 이해해 기술의 가능성과 한계를 판단해야 한다는 점을 배웠습니다.",
    stack: "ResNet · PyTorch"
  },
  {
    id: "perenni", number: "04", name: "perenni", category: "E-COMMERCE",
    title: "브랜드의 온라인 쇼핑 공간 구현",
    summary: "Cafe24 SmartDesign 환경에서 실버 주얼리 브랜드의 쇼핑몰 페이지를 구현한 프로젝트.",
    role: "쇼핑몰 페이지 구현",
    contribution: ["Cafe24 SmartDesign 기반 페이지 구현", "상품 카테고리와 컬렉션 구조 반영", "온라인 상품 탐색을 위한 웹페이지 구성"],
    insight: "이커머스는 상품을 나열하는 화면을 넘어 카테고리와 컬렉션을 통해 상품을 탐색하도록 구성되는 디지털 서비스라는 점을 경험했습니다.",
    stack: "Cafe24 SmartDesign"
  },
  {
    id: "zara", number: "05", name: "ZARA Case Study", category: "CUSTOMER EXPERIENCE",
    title: "고객의 문제를 끝까지 해결하다",
    summary: "반복 방문에도 해결되지 않았던 고객의 컴플레인을 매장과 본사의 입장을 조율해 해결한 경험.",
    role: "Customer Problem Solving",
    contribution: ["고객이 겪은 불편과 기존 방문 과정 파악", "매장 책임자와 본사 담당자 사이 해결 방안 조율", "고객에게 가능한 해결 방안을 설명하고 동의 확인", "고객 컴플레인 해결"],
    insight: "문제 해결은 책임을 나누는 것이 아니라 해결을 위해 먼저 움직이는 것에서 시작됩니다. 고객의 관점에서 문제를 바라보고 서로 다른 입장을 조율하는 자세를 배웠습니다.",
    stack: "Customer Insight · Problem Solving · Communication"
  }
];

const experiences = [
  { company: "ZARA RETAIL KOREA", period: "1 YEAR", role: "Customer Service", desc: "고객 응대와 현장 문제 해결을 경험했습니다. 반복적으로 발생한 고객 컴플레인을 해결하기 위해 매장과 본사 간 의견을 조율했습니다.", tags: "CUSTOMER INSIGHT · PROBLEM SOLVING · COMMUNICATION" },
  { company: "E-MART", period: "1 YEAR", role: "Retail Operation", desc: "물류, 고객 응대, 매장 운영을 경험하며 유통 현장의 업무 흐름과 운영 구조를 이해했습니다.", tags: "FIELD UNDERSTANDING · OPERATION" },
  { company: "SHINSEGAE L&B", period: "5 MONTHS", role: "Wine Sales", desc: "와인 판매를 통해 고객의 취향과 니즈를 파악하고 제품을 제안하는 경험을 쌓았습니다.", tags: "CUSTOMER NEEDS · PRODUCT KNOWLEDGE" }
];

function Header({ page, setPage }) {
  const [open, setOpen] = useState(false);
  const nav = ["HOME", "ABOUT", "PROJECTS", "EXPERIENCE", "CONTACT"];
  const go = (item) => { setPage(item); setOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return <>
    <header className="header">
      <button className="wordmark" onClick={() => go("HOME")} aria-label="Home">PORTFOLIO<span>.</span></button>
      <nav className="desktop-nav">{nav.map(n => <button key={n} className={page === n ? "active" : ""} onClick={() => go(n)}>{n}</button>)}</nav>
      <button className="menu-toggle" aria-expanded={open} onClick={() => setOpen(!open)} aria-label="메뉴 열기">{open ? "CLOSE" : "MENU"} <span>{open ? "×" : "＋"}</span></button>
    </header>
    {open && <div className="mobile-menu">{nav.map((n, i) => <button key={n} onClick={() => go(n)}><small>0{i+1}</small>{n}</button>)}</div>}
  </>;
}

function Footer({ setPage }) {
  return <footer className="footer">
    <div><span className="eyebrow light">PLAN MYSELF, DESIGN THE VALUE.</span><h2>최초의 기획은<br/>나 자신이다.</h2></div>
    <div className="footer-right"><div className="footer-links">{["HOME","ABOUT","PROJECTS","EXPERIENCE","CONTACT"].map(n => <button key={n} onClick={() => {setPage(n); window.scrollTo(0,0);}}>{n}</button>)}</div><a href="https://github.com/vpfjt567" target="_blank" rel="noreferrer">GITHUB ↗</a><small>© 2026 PORTFOLIO. ALL RIGHTS RESERVED.</small></div>
  </footer>;
}

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

// Set a project image URL here when a screenshot is available.
const projectImages = {};

function ProjectVisual({ project }) {
  const src = projectImages[project.id];
  return <div className={`project-visual visual-${project.id}`}>
    {src ? <img src={src} alt={`${project.name} 프로젝트 화면`} /> :
      <div className="visual-art" aria-hidden="true">
        <div className="art-sheet"><span>{project.category}</span><div className="art-lines"><i/><i/><i/></div></div>
        <div className="art-front"><small>PROJECT {project.number}</small><b>{project.name}</b></div>
      </div>}
  </div>;
}

function ProjectCard({ project, onClick, featured = false }) {
  return <button className={`project-card ${featured ? "featured" : ""}`} onClick={() => onClick(project)}>
    <ProjectVisual project={project}/>
    <div className="project-card-copy">
      <div className="project-meta"><span>PROJECT {project.number} / {project.category}</span><span aria-hidden="true">↗</span></div>
      <h3>{project.name}</h3><strong className="project-subtitle">{project.id === "drawry" ? "AI 그림 일기 서비스" : project.id === "5tory" ? "SNS 플랫폼 및 릴스 기능 구현" : project.id === "skin" ? "AI 이미지 분류 기반 피부 분석 프로젝트" : project.title}</strong>
      <p>{featured ? ({drawry: "LLM을 활용해 사용자의 일기를 분석하고 개인화된 이미지와 주간 4컷 만화를 생성하는 AI 서비스.", "5tory": "SNS의 콘텐츠 생성부터 소비와 상호작용까지 이어지는 사용자 경험을 구현한 프로젝트.", skin: "ResNet 기반 이미지 분류 모델 학습과 성능 분석을 통해 AI 기술을 서비스에 연결한 프로젝트."}[project.id]) : project.summary}</p>
      <div className="project-role"><span>MY ROLE</span>{project.id === "5tory" ? "릴스 기능 전체 개발 및 관련 DB·Frontend 구현" : project.role}</div>
    </div>
  </button>;
}

const processSteps = [
  ["DISCOVER", "발견", "왜 필요한가"],
  ["DEFINE", "정의", "무엇을 해결할 것인가"],
  ["DESIGN", "설계", "어떻게 사용할 것인가"],
  ["IMPLEMENT", "구현", "실제로 동작하는가"]
];

function Home({ setPage, openProject }) {
  return <main className="home-main">
    <section className="hero">
      <div className="profile-card">
        <span className="profile-role">서비스 기획 · AI/디지털 서비스 구현</span>
        <h1>최초의 기획은<br className="mobile-break"/> 나 자신이다.</h1>
        <p>나를 이해하고, 가능성을 발견하며, 나만의 가치를 설계합니다.</p>
        <span className="profile-keywords">INSIGHT × STRATEGY × TECHNOLOGY</span>
      </div>
      <div className="hero-process">
        <div className="process-label">PLANNING PROCESS</div>
        <div className="process-grid">{processSteps.map(([en, ko, desc], i) =>
          <div className="process-step" key={en}><span className="step-number">0{i+1}</span><h2>{en} <span>— {ko}</span></h2><p>{desc}</p></div>
        )}</div>
      </div>
    </section>
    <section className="section projects-home">
      <SectionHeading eyebrow="01 / SELECTED WORKS" title="Selected Projects" text="문제를 발견하고 기술을 활용해 서비스로 연결한 대표 프로젝트입니다."/>
      <div className="featured-grid">{projects.slice(0,3).map(p => <ProjectCard key={p.id} project={p} featured onClick={openProject}/>)}</div>
      <div className="section-action"><button className="text-link" onClick={() => setPage("PROJECTS")}>ALL PROJECTS ↗</button></div>
    </section>
    <section className="intro-strip"><span className="eyebrow">02 / ABOUT</span><div><h2>사람을 이해하고,<br/>가능성을 설계합니다.</h2><p>고객의 니즈를 발견하고 문제의 본질을 파악합니다. 시장과 데이터를 바탕으로 방향을 설정하고, 기술을 활용해 실현 가능한 상품과 서비스를 기획합니다.</p><button className="text-link" onClick={() => setPage("ABOUT")}>MORE ABOUT ME ↗</button></div></section>
    <section className="experience-band"><span className="eyebrow light">03 / EXPERIENCE</span><h2>People, Problems<br/><em>& Possibilities.</em></h2><div className="experience-logos">{experiences.map(e => <div key={e.company}><b>{e.company}</b><small>{e.period}</small></div>)}</div><button className="light-link" onClick={() => setPage("EXPERIENCE")}>VIEW EXPERIENCE ↗</button></section>
    <ContactPreview setPage={setPage}/>
  </main>;
}

function About() {
  const skills = [
    ["01","Customer & Market Insight","고객 니즈와 시장 변화 파악 및 기회 요인 발견"],
    ["02","Problem Definition","현상 이면의 문제 분석 및 핵심 해결 과제 도출"],
    ["03","Product & Service Planning","고객 문제를 해결할 상품·서비스 구조 설계"],
    ["04","Brand & Business Strategy","시장과 고객을 고려한 차별화 방향 및 실행 전략"],
    ["05","Data-driven Problem Solving","데이터를 근거로 가설을 세우고 개선 방향 탐색"],
    ["06","AI & Digital Technology","기술 가능성을 실제 사용자 경험과 서비스에 연결"]
  ];
  return <main className="page-shell about-page"><div className="page-top"><span className="eyebrow">ABOUT / 01</span><h1>사람을 이해하고,<br/><em>가능성을 설계합니다.</em></h1><p className="lead">고객의 니즈를 발견하고 데이터와 기술을 활용해 실현 가능한 상품과 서비스를 기획합니다.</p></div>
    <section className="content-section philosophy"><span className="eyebrow">PLANNING PHILOSOPHY</span><div><h2>문제의 본질에서<br/>새로운 가치를 찾습니다.</h2><p>눈앞에 드러난 현상에만 집중하지 않습니다. 고객과 시장을 깊이 이해하고 문제의 근본적인 원인을 찾아, 실현 가능한 해결책으로 연결하는 것이 제가 생각하는 기획입니다.</p><div className="process-line">{["UNDERSTAND","DEFINE","SOLVE"].map((x,i)=><div key={x}><small>0{i+1}</small><b>{x}</b></div>)}</div></div></section>
    <section className="content-section"><span className="eyebrow">CORE COMPETENCIES</span><div className="skills-list">{skills.map(s=><div className="skill-row" key={s[0]}><small>{s[0]}</small><h3>{s[1]}</h3><p>{s[2]}</p></div>)}</div></section>
    <section className="content-section work-process"><span className="eyebrow">WORK PROCESS</span><div className="process-cards">{[["01","RESEARCH","시장·고객 조사"],["02","ANALYZE","데이터 및 문제 분석"],["03","STRATEGIZE","방향과 전략 수립"],["04","PLAN","상품·서비스 구체화"],["05","VALIDATE","실행 결과 및 개선점 검증"]].map(x=><div key={x[0]}><small>{x[0]}</small><b>{x[1]}</b><p>{x[2]}</p></div>)}</div></section>
    <section className="profile-note"><span className="eyebrow">PROFILE</span><p>INFORMATION PROCESSING CRAFTSMANSHIP · NATIONAL MAKEUP CERTIFICATE</p></section>
  </main>;
}

function Projects({ openProject }) {
  return <main className="page-shell"><div className="page-top"><span className="eyebrow">PROJECTS / 02</span><h1>Ideas into<br/><em>Experiences.</em></h1><p className="lead">고객과 사용자의 문제를 이해하고, 데이터와 기술을 활용해 서비스로 연결한 프로젝트입니다.</p></div><div className="project-list">{projects.map(p=><ProjectCard key={p.id} project={p} onClick={openProject}/>)}</div></main>;
}

function ProjectDetail({ project, back, openProject }) {
  const index = projects.findIndex(p => p.id === project.id);
  return <main className="page-shell detail-page"><button className="back-link" onClick={back}>← ALL PROJECTS</button><div className="page-top"><span className="eyebrow">{project.number} / {project.category}</span><h1>{project.name}<br/><em>{project.title}</em></h1><p className="lead">{project.summary}</p><div className="detail-role"><span>MY ROLE</span><b>{project.role}</b></div></div>
    <section className="content-section"><span className="eyebrow">PROJECT OVERVIEW</span><div><h2>{project.title}</h2><p>{project.summary}</p></div></section>
    <section className="content-section"><span className="eyebrow">MY CONTRIBUTION</span><div className="contribution-list">{project.contribution.map((c,i)=><div key={c}><small>0{i+1}</small><p>{c}</p></div>)}</div></section>
    <section className="content-section"><span className="eyebrow">TECHNOLOGY & TOOLS</span><div className="stack-line">{project.stack}</div></section>
    <section className="detail-insight"><span className="eyebrow light">OUTCOME & INSIGHT</span><h2>{project.insight}</h2></section>
    <div className="detail-navigation">
      <button className="back-link" onClick={back}>← BACK TO PROJECTS</button>
      <button className="back-link" onClick={() => openProject(projects[(index + 1) % projects.length])}>NEXT PROJECT / {projects[(index + 1) % projects.length].name} →</button>
    </div>
  </main>;
}

function Experience({ openProject }) {
  return <main className="page-shell"><div className="page-top"><span className="eyebrow">EXPERIENCE / 03</span><h1>Understanding<br/><em>People & Business.</em></h1><p className="lead">현장에서 고객을 만나고 운영 과정을 경험하며 문제를 발견하고 해결하는 관점을 배웠습니다.</p></div><div className="timeline">{experiences.map((e,i)=><article className="timeline-item" key={e.company}><div className="timeline-index">0{i+1}</div><div><span className="eyebrow">{e.period} · {e.role}</span><h2>{e.company}</h2><p>{e.desc}</p><small>{e.tags}</small>{i===0&&<div className="case-link"><b>FEATURED CASE</b><p>고객의 문제를 끝까지 해결하다.</p><button className="text-link" onClick={() => openProject(projects.find(p => p.id === "zara"))}>ZARA CASE STUDY ↗</button></div>}</div></article>)}</div></main>;
}

function ContactPreview({ setPage }) {
  return <section className="contact-section"><span className="eyebrow light">04 / CONTACT</span><h2>새로운 가능성을 함께<br/><em>설계할 기회를 기다립니다.</em></h2><p>고객을 이해하고 더 나은 가치를 만드는 일에 함께하고 싶습니다.</p><button className="light-link" onClick={() => setPage("CONTACT")}>GET IN TOUCH ↗</button></section>;
}

function Contact() {
  return <main className="contact-page"><span className="eyebrow light">CONTACT / 04</span><h1>Let's create<br/><em>something meaningful.</em></h1><p>새로운 가능성을 함께 설계할 기회를 기다립니다.</p><div className="contact-links"><a href="https://github.com/vpfjt567" target="_blank" rel="noreferrer">GITHUB ↗ <small>github.com/vpfjt567</small></a><div>EMAIL <small>연락처 추후 등록</small></div></div></main>;
}

export default function App() {
  const [page, setPage] = useState("HOME");
  const [selectedProject, setSelectedProject] = useState(null);
  const navigate = p => { setSelectedProject(null); setPage(p); window.scrollTo(0,0); };
  const openProject = p => { setSelectedProject(p); setPage("PROJECT_DETAIL"); window.scrollTo(0,0); };
  const goBack = () => { setSelectedProject(null); setPage("PROJECTS"); window.scrollTo(0,0); };
  return <><div className={page === "HOME" ? "home-top" : "inner-top"}><Header page={page === "PROJECT_DETAIL" ? "PROJECTS" : page} setPage={navigate}/></div>
    {page === "HOME" && <Home setPage={navigate} openProject={openProject}/>}
    {page === "ABOUT" && <About/>}
    {page === "PROJECTS" && <Projects openProject={openProject}/>}
    {page === "PROJECT_DETAIL" && selectedProject && <ProjectDetail project={selectedProject} back={goBack} openProject={openProject}/>}
    {page === "EXPERIENCE" && <Experience openProject={openProject}/>}
    {page === "CONTACT" && <Contact/>}
    <Footer setPage={navigate}/>
  </>;
}
