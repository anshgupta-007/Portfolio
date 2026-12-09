import { FiBookOpen } from "react-icons/fi";

import { skillGroups } from "../constants";

export default function About() {
  return (
    <section className="section-band" id="about" aria-labelledby="about-title">
      <div className="container section-split about-inner">
        <div className="about-copy">
          <h2 id="about-title">About<span>.</span></h2>
          <p>
            I’m a full-stack developer interested in backend engineering and competitive programming.
            My projects include a coding contest platform and an internship portal for LNMIIT.
          </p>
          <div className="education">
            <span className="education-icon"><FiBookOpen aria-hidden="true" /></span>
            <div>
              <h3>LNMIIT, Jaipur</h3>
              <p>B.Tech in Communication and Computer Engineering</p>
              <p>2022–2026</p>
            </div>
          </div>
        </div>
        <div className="skills">
          <h3>Technical skills</h3>
          <div className="skill-groups">
            {skillGroups.map(({ name, skills }) => (
              <div key={name}>
                <h4>{name}</h4>
                <ul className="tags" aria-label={name}>
                  {skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
