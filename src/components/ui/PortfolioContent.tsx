"use client";

import PhotographyGallery from "./PhotographyGallery";
import TechnologyShelf from "./TechnologyShelf";
import ContactPanel from "./ContactPanel";
import AchievementArchive from "./AchievementArchive";
import {CVPanel} from "./CVPanel";
import {RoomNotes} from "./EggInspector";
import {ProjectCard} from "./ProjectPresentation";
import { ArrowUpRightIcon, CodeIcon, CornerDownRightIcon, CpuIcon, PaletteIcon, ServerIcon } from "./Icons";
import { developmentProjects, hardwareProjects, profile, researchProjects, skillGroups, type Project, type SectorId, type SkillGroup } from "@/data/portfolio";

function Projects({ items }: { items: Project[] }) {
  return <div className="project-grid">{items.map(project=><ProjectCard key={project.id||project.title} project={project}/>)}</div>;
}

function SkillIcon({ id }: { id: SkillGroup["id"] }) {
  switch (id) {
    case "frontend": return <CodeIcon size={16} />;
    case "backend": return <ServerIcon size={16} />;
    case "design": return <PaletteIcon size={16} />;
    case "hardware": return <CpuIcon size={16} />;
  }
}

function SkillsSection() {
  return (
    <section className="skills-section" aria-label="Keahlian dan fokus teknis">
      <span className="eyebrow">KEAHLIAN &amp; FOKUS</span>
      <h3>Bidang yang dikerjakan</h3>
      <div className="skills-grid">
        {skillGroups.map(group => (
          <article key={group.id} className="skill-card">
            <div className="skill-card-head">
              <span className="skill-icon"><SkillIcon id={group.id} /></span>
              <h4>{group.title}</h4>
            </div>
            <p>{group.summary}</p>
            <ul className="skill-chips">
              {group.items.map(item => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function SectorContent({ id }: { id: SectorId }) {
  switch (id) {
    case "operator": return <>
      <p className="section-intro">{profile.introduction}</p>
      <div className="operator-grid"><div className="portrait-slot">{profile.portrait ? <img src={profile.portrait} alt={`Foto profil ${profile.name}`} width="720" height="960" loading="lazy" /> : <><div className="operator-mark" aria-hidden="true">S<span><ArrowUpRightIcon size={24} /></span></div><span className="mono">OPERATOR / SYAHDAN</span><small>Foto profil belum ditambahkan</small></>}</div>
      <div className="operator-info"><span className="eyebrow">Di balik fasilitas</span><h3>{profile.name}</h3><p>{profile.role}</p><div className="education">{profile.universityLogo && <img src={profile.universityLogo} alt="Logo resmi Universitas Airlangga" width="56" height="56" />}<span className="mono">PENDIDIKAN</span><h4>{profile.university}</h4><p>{profile.faculty}<br />{profile.program}</p></div></div></div>
      <div className="interest-tags">{profile.focusAreas.map(area=><span key={area}>{area}</span>)}</div>
      <SkillsSection/>
      <AchievementArchive/><CVPanel/>
    </>;
    case "development": return <><p className="section-intro">Tempat ide diterjemahkan menjadi antarmuka dan kode. Mencakup web interaktif, proyek kuliah, hingga eksperimen antarmuka.</p><Projects items={developmentProjects} /></>;
    case "film": return <PhotographyGallery />;
    case "workshop": return <><p className="section-intro">Belajar lewat perangkat yang bisa dirakit dan diuji secara fisik — mulai dari mikrokontroler hingga prototyping elektronik.</p><Projects items={hardwareProjects} /><div className="note"><span aria-hidden="true"><CornerDownRightIcon size={14} /></span> Foto rangkaian, daftar komponen, dan kode eksperimen akan menyusul saat dokumentasi siap.</div></>;
    case "research": return <><p className="section-intro">Ruang untuk eksplorasi teknis jangka panjang, termasuk AI lokal dan pengelolaan server pribadi.</p><Projects items={researchProjects} /><div className="ev-note"><div className="ev-face" aria-hidden="true"><i /><i /></div><div><span className="eyebrow">Kenalkan, EV.</span><h3>Little Friend</h3><p>EV adalah karakter robot kecil yang direncanakan sebagai antarmuka untuk asisten LLM lokal. Saat ini EV berfungsi sebagai panduan lokal di portfolio tanpa koneksi AI eksternal.</p></div></div></>;
    case "transmission": return <><p className="section-intro">Punya ide, ingin berkolaborasi, atau sekadar bertukar cerita? Hubungi aku melalui kanal berikut.</p><ContactPanel /></>;
  }
}

export default function PortfolioContent({id}:{id:SectorId}) { return <><SectorContent id={id}/><RoomNotes room={id}/>{["development","workshop","film","research"].includes(id)&&<TechnologyShelf room={id}/>}</>; }
