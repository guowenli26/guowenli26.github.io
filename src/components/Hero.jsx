import React, { lazy, Suspense, useState } from "react";
import "../css/Hero.css";
import VisitorMap from "./VisitorMap";
import { FaGithub } from "react-icons/fa";
import { FaGoogleScholar } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { CloudSun, MapPinned, Landmark } from "lucide-react";
import { hero } from "../siteConfig";
const loadResumePreview = () => import("./ResumePreview");
const ResumePreview = lazy(loadResumePreview);

const descriptionIcons = { weather: CloudSun, place: MapPinned, university: Landmark };
const socialIcons = { email: MdEmail, github: FaGithub, scholar: FaGoogleScholar };

export default function Hero() {
  const [preview, setPreview] = useState(null);
  return (
    <div className="hero-grid"><div className="hero-left">
      <svg width="0" height="0" aria-hidden="true" style={{position:'absolute'}}>
        <defs><clipPath id="portrait-edge" clipPathUnits="objectBoundingBox">
          <path d="M.025 .17Q.028 .035 .17 .022C.44 .009 .52 .028 .80 .013Q.975 .008 .977 .18C.967 .5 .992 .58 .977 .84Q.966 .98 .81 .978C.68 .976 .42 .99 .17 .979Q.016 .979 .02 .81C.033 .55 .007 .42 .025 .17Z"/>
        </clipPath></defs>
      </svg>
      <img src={hero.profileImage} alt={hero.name} className="profile-pic" draggable={false} fetchPriority="high" />
      <div className="hero-meta">
        <h1 className="meta-name">{hero.name} <span lang="zh-CN">李国文</span></h1><div>{hero.title}</div>
        <div className="meta-description">
          {hero.descriptions.map((item) => {
            const Icon = descriptionIcons[item.icon];
            return <div className="meta-description-row" data-kind={item.icon} key={item.text}>{Icon && <Icon aria-hidden="true" />}<span>{item.text}</span></div>;
          })}
        </div>
        <a className="address" href={hero.socialLinks[0].url}>{hero.socialLinks[0].url.slice(7)}</a>
        <VisitorMap />
        <div className="meta-link">
          {hero.primaryLinks.map((link) => <a className="meta-linkitem" href={link.url} target={link.url.startsWith("#") ? undefined : "_blank"} rel="noreferrer" key={link.label}
            aria-haspopup={link.preview === "pdf" ? "dialog" : undefined}
            onPointerEnter={() => { if (link.preview === "pdf") void loadResumePreview(); }}
            onFocus={() => { if (link.preview === "pdf") void loadResumePreview(); }}
            onClick={event => { if (link.preview === "pdf" && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) { event.preventDefault(); setPreview(link); } }}>{link.label}</a>)}
        </div>
        <div className="contact-small">{hero.socialLinks.map((item) => {
          const Icon = socialIcons[item.icon];
          return <a key={item.label} aria-label={item.label} title={item.label} href={item.url} target="_blank" rel="noreferrer" className="icon-link">{Icon && <Icon />}</a>;
        })}</div>
        <div className="small-text">Last updated: {import.meta.env.VITE_BUILD_DATE}</div>
      </div>
    </div>{preview && <Suspense fallback={null}><ResumePreview url={preview.url} name={hero.name} onClose={() => setPreview(null)} /></Suspense>}</div>
  );
}
