"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./landing.module.css";

export function WorkflowCarousel({ children }: { children: ReactNode }) {
  const stepsRef = useRef<HTMLOListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateControls = useCallback(() => {
    const steps = stepsRef.current;
    if (!steps) return;

    setAtStart(steps.scrollLeft <= 1);
    setAtEnd(steps.scrollWidth - steps.clientWidth - steps.scrollLeft <= 1);
  }, []);

  useEffect(() => {
    const steps = stepsRef.current;
    if (!steps) return;

    const observer = new ResizeObserver(updateControls);
    observer.observe(steps);
    return () => observer.disconnect();
  }, [updateControls]);

  function scrollByCard(direction: -1 | 1) {
    const steps = stepsRef.current;
    if (!steps || steps.children.length < 2) return;

    const [first, second] = steps.children;
    const distance =
      second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    steps.scrollBy({ left: direction * distance });
  }

  return (
    <>
      <div className={`${styles.sectionIntro} ${styles.workflowIntro}`}>
        <h2 id="workflow-title">Quy trình ứng tuyển được xây dựng</h2>
        <div className={styles.workflowControls}>
          <button
            type="button"
            aria-label="Xem bước trước"
            aria-controls="workflow-steps"
            disabled={atStart}
            onClick={() => scrollByCard(-1)}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Xem bước tiếp theo"
            aria-controls="workflow-steps"
            disabled={atEnd}
            onClick={() => scrollByCard(1)}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
      <ol
        id="workflow-steps"
        ref={stepsRef}
        className={styles.steps}
        role="list"
        aria-labelledby="workflow-title"
        tabIndex={0}
        onScroll={updateControls}
      >
        {children}
      </ol>
    </>
  );
}
