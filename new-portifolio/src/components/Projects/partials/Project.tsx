import React from "react";
import type { Project as ProjectType } from "../../../types";
import styles from "./Project.module.css";

interface ProjectProps {
  project: ProjectType;
}

const Project = React.forwardRef<HTMLDivElement, ProjectProps>(function Project({ project }, ref) {
  const imagePath = `/assets/images/cover/resized/${project.image.src}`;

  const splitPath = imagePath.match(/(^\S+)(\.\w+$)/);
  let fileName;
  let fileExtension;

  if (splitPath) {
    // If a path exists
    fileName = splitPath[1];
    fileExtension = splitPath[2];
  } else {
    // No path found
    fileName = "no-img";
    fileExtension = "no-img";
  }

  return (
    <div className={`${styles.project_card} no_default_styles`} ref={ref}>
      <img
        src={`${fileName}-320${fileExtension}`}
        srcSet={`
          ${fileName}-320${fileExtension} 320w,
          ${fileName}-480${fileExtension} 480w,
          ${fileName}-640${fileExtension} 640w,
          ${fileName}-960${fileExtension} 960w,
          ${fileName}-1280${fileExtension} 1280w
        `}
        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 1280px"
        alt={project.image.alt}
        loading="lazy"
        style={{
          background: `url(${fileName}-320${fileExtension})`,
        }}
      />

      <div className={styles.contents}>
        <div className={styles.header}>
          <div className={styles.header_tittle}>
            <p className={styles.tittle}>{project.tittle}</p>
            <p className={styles.type}>{project.type}</p>
          </div>
          <p className={styles.description}>{project.description}</p>
          <p className={styles.tags}>
            {project.tags.map((tag) => {
              return (
                <span key={tag} className={`${styles.tag} ${styles[tag]}`}>
                  {tag}
                </span>
              );
            })}
          </p>
        </div>

        {project.collaborations ? (
          <div className={styles.collaborations}>
            <p className={`icons people_group ${styles.collaborations_tittle}`}>Collaborations</p>

            <div className={styles.collaborations_persons}>
              {project.collaborations.map((item) => (
                <a
                  href={item.link}
                  className={`no_default_styles button icons github brands ${styles.collaborations_link}`}
                  key={item.link}
                >
                  {item.collaborator} ({item.role})
                </a>
              ))}
            </div>
          </div>
        ) : null}

        <div className={styles.buttons}>
          {/* If has a repository link */}
          {project.repositoryLink == null ? null : (
            <a
              href={project.repositoryLink + "?utm_medium=profile&utm_campaign=portfolio"}
              className="no_default_styles icons  github brands"
            >
              View on GitHub
            </a>
          )}

          {/* If has a deployment link */}
          {project.deployment == null ? null : (
            <a
              href={project.deployment + "?utm_medium=profile&utm_campaign=portfolio"}
              className="no_default_styles icons  up_right_from_square"
            >
              {project.type == "Extension" ? "View on Mozilla Add-ons" : "Live demo"}
            </a>
          )}
        </div>
      </div>
    </div>
  );
});

export default Project;
