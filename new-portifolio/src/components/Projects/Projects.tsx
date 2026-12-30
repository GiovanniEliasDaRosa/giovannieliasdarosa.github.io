import React, { useCallback, useEffect, useState } from "react";
import projectsData from "../../data/projects.json";
import type { Project as ProjectType } from "../../types";
import Project from "./partials/Project";
import styles from "./Projects.module.css";

type sides = {
  value: number;
  index: number | null;
};

export default function Projects() {
  const projects: ProjectType[] = [...projectsData].reverse();

  const projectContainerRef = React.useRef<HTMLDivElement | null>(null);
  const projectsRefs = React.useRef<(HTMLDivElement | null)[]>([]);

  const [index, setIndex] = useState(0);

  const [scrolled, setScrolled] = useState("left");
  const scrollTimeoutRef = React.useRef<number | null>(null);
  const skipSeekRef = React.useRef<boolean>(false);

  const selectedDotsRef = React.useRef<HTMLDivElement | null>(null);
  const indexRef = React.useRef<number>(0);
  const dotsRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const lastDotRef = React.useRef<number | null>(null);
  const dotsVisualUpdateTimeoutRef = React.useRef<number | null>(null);

  const [mobile, setMobile] = useState(false);

  // Mark: Carousel
  const updateMask = useCallback(() => {
    const container = projectContainerRef.current;
    // If there is no container
    if (!container) return;

    let current = container.scrollLeft;
    let scrollMax = container.scrollLeftMax ?? container.scrollWidth - container.clientWidth;

    function seekSelected() {
      if (!container) return;

      const middleContainer = container.scrollLeft + container.clientWidth / 2;
      let betterLeft: sides = {
        value: -Infinity,
        index: null,
      };
      let betterRight: sides = {
        value: Infinity,
        index: null,
      };

      for (let i = 0; i < projectsRefs.current.length; i++) {
        const project = projectsRefs.current[i];

        if (!project) return;

        const fromLeft = project.offsetLeft >= container.scrollLeft;
        const fromRight = project.offsetLeft <= container.scrollLeft + container.clientWidth;

        if (!fromLeft || !fromRight) {
          continue;
        }

        const middle = project.offsetLeft + project.clientWidth - middleContainer;

        if (middle > betterLeft.value && middle < 0) {
          betterLeft = {
            value: middle,
            index: i,
          };
        }

        if (middle < betterRight.value && middle > 0) {
          betterRight = {
            value: middle,
            index: i,
          };
        }
      }

      updateStepVisual(Math.max(betterLeft.value, betterRight.value));
    }

    if (mobile) {
      setScrolled("none");

      if (current == 0) {
        updateStepVisual(0);
      } else if (current == scrollMax) {
        updateStepVisual(projectsRefs.current.length - 1);
      }

      seekSelected();
      return;
    }

    if (current == 0) {
      setScrolled("left");

      if (skipSeekRef.current) return;

      updateStepVisual(0);
      return;
    } else if (current == scrollMax) {
      setScrolled("right");

      if (skipSeekRef.current) return;

      updateStepVisual(projectsRefs.current.length - 1);
      return;
    } else {
      setScrolled("middle");

      if (skipSeekRef.current) return;
    }

    seekSelected();
  }, [skipSeekRef, mobile]);

  const scrolling = useCallback(() => {
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    // If want to update mask only
    if (skipSeekRef.current) {
      scrollTimeoutRef.current = setTimeout(() => {
        updateMask();
        skipSeekRef.current = false;
      }, 150);

      return;
    }

    updateMask();
  }, [scrollTimeoutRef, updateMask]);

  const updateStepVisual = useCallback(
    (step: number) => {
      const fontSize = parseFloat(window.getComputedStyle(document.documentElement).fontSize);
      let lastIndex: number = 0;

      if (dotsVisualUpdateTimeoutRef.current) {
        clearTimeout(dotsVisualUpdateTimeoutRef.current);
      }

      // If has spammed button
      if (lastDotRef.current == null) {
        lastIndex = indexRef.current;
        lastDotRef.current = lastIndex;
      } else {
        lastIndex = lastDotRef.current;
      }

      setIndex(step);

      const previousBounding: HTMLSpanElement | null = dotsRefs.current[lastIndex];
      const thisBounding: HTMLSpanElement | null = dotsRefs.current[step];

      // If there not a last bounding or current bouding
      if (!previousBounding || !thisBounding) return;

      const left = Math.min(previousBounding.offsetLeft, thisBounding.offsetLeft);
      const spaces = Math.abs(lastIndex - step);
      const fullSize = (spaces * 0.75 + 0.5) * fontSize;

      // If there is not a currently selected dot
      if (!selectedDotsRef.current) return;

      selectedDotsRef.current.style.transition = "none";

      selectedDotsRef.current.style.left = `${left}px`;
      selectedDotsRef.current.style.width = `${fullSize}px`;
      selectedDotsRef.current.setAttribute("data-changing", "false");

      setTimeout(() => {
        // If there is not a currently selected dot
        if (!selectedDotsRef.current) return;

        selectedDotsRef.current.style.transition = `
          left  0.4s 0.25s cubic-bezier(0.2, 0.6, 0.4, 1),
          width 0.4s 0.25s cubic-bezier(0.2, 0.6, 0.4, 1)`;
        selectedDotsRef.current.style.width = `0.5em`;
        selectedDotsRef.current.style.left = `${thisBounding.offsetLeft}px`;
        selectedDotsRef.current.setAttribute("data-changing", "true");
      });

      dotsVisualUpdateTimeoutRef.current = setTimeout(() => {
        // If there is not a currently selected dot, or a last dot reference
        if (!selectedDotsRef.current) return;

        selectedDotsRef.current.style.transition = "none";
        lastDotRef.current = null;
      }, 400);
    },
    [setIndex],
  );

  function clickStep(step: number) {
    // Same position, ignore
    if (index == step) return;

    updateStepVisual(step);

    projectsRefs.current[step]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
    });
    skipSeekRef.current = true;
  }

  function previous() {
    const previous = Math.max(index - 1, 0);
    updateStepVisual(previous);

    projectsRefs.current[previous]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
    });
    skipSeekRef.current = true;
  }

  function next() {
    const next = Math.min(index + 1, projects.length - 1);
    updateStepVisual(next);

    projectsRefs.current[next]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
    });
    skipSeekRef.current = true;
  }

  const updateCaroseulDisplay = useCallback(() => {
    const fontSize = parseFloat(window.getComputedStyle(document.documentElement).fontSize);
    const isMobile = window.innerWidth < fontSize * 43;

    setMobile((prevMobile) => {
      if (prevMobile === isMobile) return prevMobile;

      return isMobile;
    });

    if (isMobile) {
      setScrolled("none");
    } else {
      updateMask();
    }
  }, [updateMask]);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  useEffect(() => {
    // Mark: Mobile
    let timeoutUpdateHeader: number | null = null;

    function debounceUpdateCaroseulDisplay() {
      if (timeoutUpdateHeader) {
        clearTimeout(timeoutUpdateHeader);
      }

      timeoutUpdateHeader = setTimeout(updateCaroseulDisplay, 150);
    }

    updateCaroseulDisplay();

    window.addEventListener("resize", debounceUpdateCaroseulDisplay);

    return () => {
      window.removeEventListener("resize", debounceUpdateCaroseulDisplay);
    };
  }, [updateCaroseulDisplay]);

  useEffect(() => {
    const container: HTMLDivElement | null = projectContainerRef.current;

    if (!container) return;

    container.addEventListener("scroll", scrolling);

    return () => {
      container.removeEventListener("scroll", scrolling);
    };
  }, [scrolling]);

  return (
    <section className={`${styles.projects} full_width`} id="projects">
      <h2>Projects</h2>

      <div className={styles.projects_div}>
        <div
          className={styles.projects_div_scroll}
          ref={projectContainerRef}
          data-scroll={scrolled}
        >
          {projects.map((project, i) => {
            return (
              <Project
                key={project.tittle}
                project={project}
                ref={(el) => {
                  projectsRefs.current[i] = el;
                }}
              />
            );
          })}
        </div>

        <div className={styles.dots} role="group" aria-label="Project navigation">
          <div className={styles.selectedDot} ref={selectedDotsRef} aria-hidden="true" />

          {projects.map((project, i) => (
            <button
              key={project.tittle}
              type="button"
              data-reset-styles="true"
              aria-label={`Go to project ${i + 1}: ${project.tittle}`}
              aria-current={index === i ? "true" : undefined}
              onClick={() => clickStep(i)}
              ref={(el) => {
                dotsRefs.current[i] = el;
              }}
            />
          ))}
        </div>

        {/* If no mobile, show buttons */}
        {!mobile ? (
          <>
            <button
              className={`${styles.goleft} icons nomargin chevron_left`}
              aria-label="Go left"
              onClick={previous}
              aria-hidden={scrolled == "left"}
              style={{ display: scrolled == "left" ? "none" : "" }}
            ></button>
            <button
              className={`${styles.goright} icons nomargin chevron_right`}
              aria-label="Go right"
              onClick={next}
              aria-hidden={scrolled == "right"}
              style={{ display: scrolled == "right" ? "none" : "" }}
            ></button>
          </>
        ) : null}
      </div>
    </section>
  );
}
