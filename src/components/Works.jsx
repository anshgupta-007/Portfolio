import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight, FiCheck, FiTerminal } from "react-icons/fi";

import { featuredProject, profile, projects } from "../constants";

function Tags({ tags }) {
  return (
    <ul className="tags" aria-label="Technologies">
      {tags.map((tag) => <li key={tag}>{tag}</li>)}
    </ul>
  );
}

function CodePreview() {
  return (
    <div className="code-visual" aria-hidden="true">
      <div className="terminal">
        <div className="terminal-bar">
          <div className="terminal-dots"><i /><i /><i /></div>
          <span><FiTerminal /> solution.py</span>
        </div>
        <div className="terminal-code">
          <div><span className="line-number">1</span><b>def</b> <em>solve</em>(numbers):</div>
          <div><span className="line-number">2</span><span className="line-indent"><b>return</b> sum(numbers)</span></div>
          <div><span className="line-number">3</span></div>
          <div><span className="line-number">4</span><b>assert</b> solve([<strong>1</strong>, <strong>2</strong>, <strong>3</strong>]) == <strong>6</strong></div>
        </div>
        <div className="terminal-result"><FiCheck /> Sample test passed</div>
      </div>
    </div>
  );
}

export default function Works() {
  const { name, role, description, tags, source, demo } = featuredProject;

  return (
    <section className="container section-space" id="project" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title">Projects<span>.</span></h2>
        <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
          More on GitHub <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>

      <article className="featured-project">
        <div className="featured-copy">
          <p className="eyebrow">{role}</p>
          <h3>{name}</h3>
          <p className="project-description">{description}</p>
          <Tags tags={tags} />
          <div className="featured-actions">
            <a className="button button-dark" href={source} target="_blank" rel="noreferrer">
              <FaGithub aria-hidden="true" /> Source code <FiArrowUpRight aria-hidden="true" />
            </a>
            <a className="button button-dark" href={demo} target="_blank" rel="noreferrer">
              Live site <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
        <CodePreview />
      </article>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.source}>
            <div className="project-thumbnail">
              <img src={project.image} alt="" loading="lazy" />
            </div>
            <div className="project-copy">
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <Tags tags={project.tags} />
              <div className="project-links">
                <a className="text-link" href={project.source} target="_blank" rel="noreferrer" aria-label={`${project.name} source code`}>
                  <FaGithub aria-hidden="true" /> Code
                </a>
                <a className="text-link" href={project.demo} target="_blank" rel="noreferrer" aria-label={`${project.name} live site`}>
                  Live site <FiArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
