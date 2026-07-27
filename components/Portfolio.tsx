"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects, type ImageItem, type Presentation, type Project } from "./project-config";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

function Hero() {
  return <section data-section="hero" className="hero">
    <div className="hero-top"><div className="hero-name"><h1>Aldu</h1><p>Multidisciplinary Graphic Designer</p></div><div data-role="hero-photo" className="hero-photo">portrait-<br />headshot.jpg</div><div className="hero-copy"><p>From digital systems to <strong>real-life</strong> brand experiences. I design across identities, presentations, campaigns, motion, and <strong>audiovisual content</strong>.</p><p>What can I say? Design is <a href="#footer">my thing!</a></p></div></div>
    <div data-role="pill-row" className="pills">{[["Brand Identity", undefined, "brand-identity.svg"], ["Presentations", "& One-Pagers", "b2b-presentations.svg"], ["Template", "Systems", "design-systems.svg"], ["Brand", "Experiences", "creative-direction.svg"], ["Motion", "Graphics", "motion-graphics.svg"], ["Content", "Creation"], ["Visual", "Storytelling"]].map(([firstLine, secondLine, icon]) => <div data-role="tag-pill" className="pill" key={firstLine}>{icon ? <img className="pill-icon" src={`/images/icons/${icon}`} alt="" /> : <i aria-hidden="true" />}<span>{firstLine}{secondLine && <><br />{secondLine}</>}</span></div>)}</div>
    <div className="chevron-wrap"><button className="chevron" aria-label="Scroll to case studies" onClick={() => gsap.to(window, { duration: 0.8, scrollTo: "#ribero", ease: "power2.inOut" })}><svg width="14" height="8" viewBox="0 0 14 8" fill="none"><path d="M1 1L7 7L13 1" stroke="#6E5FA8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></button></div>
  </section>;
}

function imageStyle(image: ImageItem): React.CSSProperties {
  return { background: image.tone };
}

function Gallery({ project, onOpen }: { project: Project; onOpen: (project: Project, index: number, source: ImageItem) => void }) {
  const tilt = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (hover: none), (pointer: coarse)").matches) return;
    const element = event.currentTarget; const box = element.getBoundingClientRect();
    const size = Math.max(box.width, box.height);
    const compensation = Math.min(2.25, Math.max(1, 250 / size));
    element.style.setProperty("--tilt-perspective", `${size * 3.5}px`);
    element.style.setProperty("--tilt-x", `${((event.clientY - box.top) / box.height - 0.5) * -16 * compensation}deg`);
    element.style.setProperty("--tilt-y", `${((event.clientX - box.left) / box.width - 0.5) * 16 * compensation}deg`);
  };
  const asset = (image: ImageItem) => image.type === "video" ? <video className="gallery-asset" src={image.src} autoPlay muted loop playsInline /> : <img className="gallery-asset" src={image.src} alt="" onError={(event) => { event.currentTarget.style.display = "none"; }} />;
  const items: { image: ImageItem; presentation?: Presentation }[] = project.presentations ? project.presentations.map((presentation) => ({ image: presentation.slides[0], presentation })) : project.images.map((image) => ({ image }));
  return <div data-role="gallery" className={`gallery gallery-${project.layout}`}>{items.map(({ image, presentation }, index) => <motion.div layoutId={`image-${project.id}-${index}`} key={image.src} className={`gallery-shared ${image.grid ?? ""} ${image.size}`} style={{ "--placeholder": image.tone } as React.CSSProperties}><button data-role="gallery-image" className="gallery-image" onPointerMove={tilt} onPointerLeave={(event) => { event.currentTarget.style.setProperty("--tilt-x", "0deg"); event.currentTarget.style.setProperty("--tilt-y", "0deg"); }} onClick={() => onOpen(presentation ? { ...project, id: `${project.id}-${presentation.title.toLowerCase()}`, images: presentation.slides } : project, presentation ? 0 : index, image)} aria-label={`View ${presentation ? `${presentation.title} presentation` : image.label}`}><div className="gallery-tilt">{asset(image)}</div>{presentation && <span className="presentation-label">{presentation.title}<b>View slides</b></span>}</button></motion.div>)}</div>;
}

function CaseStudySection({ project, onOpen }: { project: Project; onOpen: (project: Project, index: number, source: ImageItem) => void }) {
  return <section data-section={project.id} id={project.id} className="case-study" style={{ "--project-accent": project.accent } as React.CSSProperties}><div data-role="badge-col" className="badge-col"><div data-role="badge" className="badge">{project.number}</div></div><div data-role="title-col" className="title-col"><h2>{project.title}</h2><p>{project.services}</p></div><div data-role="content-col" className="content-col"><Gallery project={project} onOpen={onOpen} /><p className="description">{project.description} {project.link && <a href="#" target="_blank" rel="noreferrer">{project.link}</a>}</p><div data-role="tool-row" className="tools">{project.tools.map((tool) => <div data-role="tool-badge" className="tool" key={tool.label}><i style={{ background: tool.color, color: tool.textColor ?? "#fff" }}>{tool.mark}</i>{tool.label}</div>)}</div></div></section>;
}

function Spine() { return <div data-role="connector-line" className="connector"><div className="connector-progress" /></div>; }

function ExploreMoreWork() {
  return <section className="explore-more" aria-labelledby="explore-more-title"><div className="explore-heading"><span className="explore-plus">+</span><h2 id="explore-more-title">Explore more work</h2></div><div className="explore-cards"><a className="explore-card" href="https://www.behance.net/gallery/178892801/Social-Media-Management-and-Design-Portfolio" target="_blank" rel="noreferrer" aria-label="View Social Media Management and Design Portfolio on Behance"><img src="/images/5-More/0.png" alt="Social Media Management and Design Portfolio" /></a><a className="explore-card" href="https://www.behance.net/gallery/176099737/Graphic-Design-Portfolio" target="_blank" rel="noreferrer" aria-label="View Graphic Design Portfolio on Behance"><img src="/images/5-More/1.png" alt="Graphic Design Portfolio" /></a></div></section>;
}

function Footer() { return <footer data-section="footer" id="footer"><div><h3>Let&apos;s create something<br />great, <strong>together.</strong></h3></div><i className="divider" /><div><img className="footer-square" src="/images/icons/folder.svg" alt="" /><p>Detailed case studies available <strong>upon request.</strong></p><p className="muted">Including creative process and project development.</p></div><i className="divider" /><div data-role="contact-links" className="contacts"><b>GET IN TOUCH</b><a href="mailto:aldunnie@gmail.com"><img src="/images/icons/email.svg" alt="" />aldunnie@gmail.com</a><a href="https://linkedin.com/in/aldunnie" target="_blank" rel="noreferrer"><img src="/images/icons/linkedin.svg" alt="" />linkedin.com/in/aldunnie</a><a href="https://behance.net/aldunnie" target="_blank" rel="noreferrer"><img src="/images/icons/behance.svg" alt="" />behance.net/aldunnie</a></div></footer>; }

function Lightbox({ project, index, setOpen }: { project: Project | null; index: number; setOpen: (project: Project | null, index?: number) => void }) {
  useEffect(() => { if (!project) return; const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(null); if (event.key === "ArrowRight") setOpen(project, (index + 1) % project.images.length); if (event.key === "ArrowLeft") setOpen(project, (index - 1 + project.images.length) % project.images.length); }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, [project, index, setOpen]);
  const image = project?.images[index];
  const previous = () => { if (project) setOpen(project, (index - 1 + project.images.length) % project.images.length); };
  const next = () => { if (project) setOpen(project, (index + 1) % project.images.length); };
  return <AnimatePresence>{project && image && <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}><motion.div layoutId={`image-${project.id}-${index}`} className="lightbox-card" drag="x" dragConstraints={{ left: 0, right: 0 }} onDragEnd={(_, info) => { if (info.offset.x > 70) previous(); if (info.offset.x < -70) next(); }} onClick={(event) => event.stopPropagation()} style={imageStyle(image)}>{image.type === "video" ? <video className="gallery-asset" src={image.src} autoPlay muted loop playsInline controls /> : <img className="gallery-asset" src={image.src} alt="" onError={(event) => { event.currentTarget.style.display = "none"; }} />}<button className="lightbox-nav lightbox-previous" onClick={previous} aria-label="Previous image">‹</button><button className="lightbox-nav lightbox-next" onClick={next} aria-label="Next image">›</button><button className="lightbox-close" onClick={() => setOpen(null)} aria-label="Close gallery">×</button></motion.div></motion.div>}</AnimatePresence>;
}

export function Portfolio() {
  const page = useRef<HTMLDivElement>(null); const [openProject, setOpenProject] = useState<Project | null>(null); const [openIndex, setOpenIndex] = useState(0);
  useEffect(() => { const root = page.current; if (!root) return; const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches; const context = gsap.context(() => { const sections = gsap.utils.toArray<HTMLElement>(".case-study"); gsap.set(".connector-progress", { transformOrigin: "top", scaleY: 0 }); ScrollTrigger.create({ trigger: ".case-studies", start: "top 35%", end: "bottom 65%", scrub: !reduced, onUpdate: (self) => gsap.set(".connector-progress", { scaleY: self.progress }) }); sections.forEach((section) => { const badge = section.querySelector<HTMLElement>(".badge"); const images = section.querySelectorAll(".gallery-image"); const text = section.querySelectorAll(".title-col h2, .title-col p, .description"); const resetBadge = () => { gsap.to(badge, { scale: 1, backgroundColor: "#FBFAFF", color: "#4B2E92", duration: 0.2 }); badge?.style.setProperty("--ring-progress", "0"); }; ScrollTrigger.create({ trigger: section, start: "top center", end: "bottom center", onEnter: () => { gsap.to(badge, { scale: 1.14, backgroundColor: "#4B2E92", color: "#fff", duration: 0.25 }); gsap.to(root, { "--active-accent": section.style.getPropertyValue("--project-accent"), duration: 0.35 }); }, onLeave: resetBadge, onEnterBack: () => gsap.to(badge, { scale: 1.14, backgroundColor: "#4B2E92", color: "#fff", duration: 0.25 }), onLeaveBack: resetBadge, onUpdate: (self) => badge?.style.setProperty("--ring-progress", String(self.progress)) }); gsap.from([...text, ...images], { y: reduced ? 8 : 24, opacity: 0, scale: 0.97, stagger: 0.08, duration: reduced ? 0.25 : 0.55, ease: "power2.out", scrollTrigger: { trigger: section, start: "top 76%", once: true } }); if (!reduced && window.innerWidth > 700) gsap.to(images[0], { yPercent: -7, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 0.5 } }); }); }, root); return () => context.revert(); }, []);
  return <main data-section="page" ref={page}><Hero /><div data-role="case-studies-wrapper" className="case-studies"><Spine />{projects.map((project) => <CaseStudySection key={project.id} project={project} onOpen={(next, index) => { setOpenProject(next); setOpenIndex(index); }} />)}<ExploreMoreWork /></div><Footer /><Lightbox project={openProject} index={openIndex} setOpen={(project, index = 0) => { setOpenProject(project); setOpenIndex(index); }} /></main>;
}
