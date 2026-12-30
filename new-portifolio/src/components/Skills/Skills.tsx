import styles from "./Skills.module.css";

export default function Skills() {
  return (
    <section className={styles.skills} id="skills">
      <h2>Skills</h2>
      <ul>
        <li className="icons nomargin brands react">
          <span>
            <strong>React:</strong> Reusable UI components
          </span>
        </li>
        <li className="icons nomargin brands typescript">
          <span>
            <strong>TypeScript:</strong> Static typing for frontend applications
          </span>
        </li>
        <li className="icons nomargin brands javascript">
          <span>
            <strong>JavaScript:</strong> Application logic and interactivity
          </span>
        </li>
        <li className="icons nomargin brands html5">
          <span>
            <strong>HTML5:</strong> Semantic markup for web pages
          </span>
        </li>
        <li className="icons nomargin brands css">
          <span>
            <strong>CSS3:</strong> Responsive layouts
          </span>
        </li>
        <li className="icons nomargin folder_tree">
          <span>
            <strong>Clean Code:</strong> Readable, maintainable code
          </span>
        </li>
        <li className="icons nomargin wheelchair">
          <span>
            <strong>Accessibility (WCAG):</strong> Applying accessibility principles
          </span>
        </li>
        <li className="icons nomargin server">
          <span>
            <strong>REST APIs:</strong> Consuming REST endpoints in frontend applications
          </span>
        </li>
        <li className="icons nomargin chart_gantt">
          <span>
            <strong>Web Performance:</strong> Performance-aware loading and rendering
          </span>
        </li>
        <li className="icons nomargin brands git">
          <span>
            <strong>Git & GitHub:</strong> Version control and collaboration
          </span>
        </li>
      </ul>
    </section>
  );
}
