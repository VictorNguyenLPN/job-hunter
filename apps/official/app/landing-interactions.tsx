"use client";

import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cvExamples } from "./cv-examples";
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
        <div>
          <span className={styles.sectionLabel}>Quy trình</span>
          <h2 id="workflow-title">Từ hồ sơ đến lúc ứng tuyển</h2>
        </div>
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

export function CvExample() {
  const [selected, setSelected] = useState<number>(0);
  const example = cvExamples[selected];

  return (
    <div className={styles.example}>
      <div className={styles.exampleControls}>
        <fieldset className={styles.rolePicker}>
          <legend>Chọn vị trí ứng tuyển</legend>
          <div className={styles.roleOptions}>
            {cvExamples.map(({ id, role }, index) => (
              <label key={id}>
                <input
                  className="sr-only"
                  type="radio"
                  name="vi-tri-mau"
                  checked={selected === index}
                  onChange={() => setSelected(index)}
                />
                <span>{role}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className={styles.exampleBody}>
        <div className={styles.exampleInputs}>
          <div className={styles.requirement}>
            <h3>Yêu cầu tuyển dụng</h3>
            <p>{example.requirement}</p>
          </div>
          <figure className={styles.sourceNote}>
            <figcaption>
              <Check size={17} aria-hidden="true" /> Thông tin bạn đã xác nhận
            </figcaption>
            <blockquote>“{example.excerpt}”</blockquote>
            <p className={styles.sourceName}>{example.source}</p>
          </figure>
        </div>
        <article
          className={styles.exampleOutput}
          aria-live="polite"
          aria-atomic="true"
        >
          <div className={styles.documentHeader}>
            <p className={styles.candidateName}>Nguyễn Minh An</p>
            <span className={styles.documentLabel}>CV mẫu</span>
          </div>
          <h3>{example.role}</h3>
          <div className={styles.outputEntry}>
            <h4>{example.project}</h4>
            <p>{example.bullet}</p>
          </div>
          <div className={styles.outputEntry}>
            <h4>Kỹ năng</h4>
            <p>{example.skills}</p>
          </div>
        </article>
      </div>
    </div>
  );
}
