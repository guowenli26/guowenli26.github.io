import React, { useEffect, useState } from "react";
import { Award, GraduationCap, BookOpen, FolderKanban, Moon, Newspaper, Sun, UserRound } from "lucide-react";
import "../css/Header.css";
import { hero, education, awards, isSectionVisible } from "../siteConfig";
import useColorMode from "../hooks/useColorMode";

const NAV = [
  { id: "about", label: "About", icon: UserRound },
  { id: "news", label: "News", icon: Newspaper },
  { id: "publications", label: "Publications", icon: BookOpen },
  ...(isSectionVisible(education) ? [{ id: "education", label: "Education", icon: GraduationCap }] : []),
  ...(isSectionVisible(awards) ? [{ id: "awards", label: "Awards", icon: Award }] : []),
  { id: "projects", label: "Projects", icon: FolderKanban },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [colorMode, toggleColorMode] = useColorMode();
  const ModeIcon = colorMode === "dark" ? Sun : Moon;
  const modeLabel = colorMode === "dark" ? "Switch to light mode" : "Switch to dark mode";
  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY >= 20);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);
  const handleClick = (id) => {
    const target = id === "about" ? document.querySelector("#about .intro-text") : document.getElementById(id);
    if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 88, behavior: "smooth" });
    setMenuOpen(false);
  };
  return (
    <header style={{ "--nav-count": NAV.length }} className={`header-wrapper ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "menu-open" : ""}`}><div className="header-container">
      <button className="header-name brand-button" aria-label="Back to Guowen Li’s profile" onClick={() => {setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" })}}>
        <img className="brand-logo" src="/mark.svg" alt="" /><span className="signature">{hero.name}</span>
      </button>
      <nav aria-label="Main" className={`header-nav ${menuOpen ? "show" : ""}`}>{NAV.map((item) => {
        const Icon = item.icon;
        return <button key={item.id} className="nav-item" onClick={() => handleClick(item.id)}><span className="nav-item-content"><Icon aria-hidden="true" />{item.label}</span></button>;
      })}</nav>
      <div className="header-actions">
        <button type="button" className="theme-toggle" aria-label={modeLabel} title={modeLabel} onClick={toggleColorMode}>
          <ModeIcon aria-hidden="true" size={19} strokeWidth={1.8} />
        </button>
        <button className={`hamburger ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}><span className="bar bar1" /><span className="bar bar2" /><span className="bar bar3" /></button>
      </div>
    </div></header>
  );
}
