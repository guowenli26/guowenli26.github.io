import { Award, Trophy } from "lucide-react";
import { education, awards, isSectionVisible } from "../siteConfig";
import "../css/AcademicBackground.css";

function Education() {
  return (
    <section className="academic-section" id="education" aria-labelledby="education-heading">
      <h2 className="card-title" id="education-heading">Education</h2>
      <ul className="academic-list education-path">
        {education.items.map((item) => (
          <li key={item.institution} className="academic-item">
            <img className="school-emblem" src={item.logo} alt="" width="52" height="52" loading="lazy" />
            <div className="academic-details">
              <h3>{item.institution}</h3>
              <p className="education-program">
                <span className="education-degree">{item.degree}</span>
                {item.field && <span>{item.field}</span>}
              </p>
            </div>
            <span className="education-period">{item.period}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Honors() {
  return (
    <section className="academic-section" id="awards" aria-labelledby="awards-heading">
      <h2 className="card-title" id="awards-heading">Awards &amp; Honors</h2>
      <ul className="academic-list awards-list">
        {awards.items.map((item) => {
          const Icon = item.amount ? Trophy : Award;
          return (
            <li key={[item.title, item.organization].join("-")} className="academic-item">
              <Icon className="honor-emblem" aria-hidden="true" size={17} strokeWidth={1.65} />
              <span className="honor-title" title={item.originalTitle}>{item.title}</span>
              {item.organization && <span className="honor-organization">{item.organization}</span>}
              {item.amount && <span className="honor-amount">{item.amount}</span>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default function AcademicBackground() {
  return (
    <>
      {isSectionVisible(education) && <Education />}
      {isSectionVisible(awards) && <Honors />}
    </>
  );
}
