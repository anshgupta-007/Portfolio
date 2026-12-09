import { experiences } from "../constants";

export default function Experience() {
  return (
    <section className="experience section-band" id="work" aria-labelledby="experience-title">
      <div className="container section-split">
        <h2 id="experience-title">Work <br className="experience-break" />Experience<span>.</span></h2>
        <ul className="experience-list">
          {experiences.map(({ company, role, detail, period, initials, brand, current, description }) => (
            <li className="experience-row" key={company}>
              <span className={`company-mark company-mark--${brand}`} aria-hidden="true">{initials}</span>
              <div className="experience-copy">
                <h3>{company}</h3>
                <p>{role}</p>
                <p className="experience-detail">{detail}</p>
              </div>
              <span className={current ? "experience-current" : "experience-period"}>
                {current && <span aria-hidden="true" />}
                {period}
              </span>
              <p className="experience-description">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
