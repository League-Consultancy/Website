import { Fragment } from 'react';
import ScrollExpand from '../components/ScrollExpand/ScrollExpand';
import { useMouseGrid } from '../hooks/useMouseGrid';
import {
  ENGINEERING_FORMULA,
  HOW_WE_WORK_HEADER,
  PROCESS_STEPS,
  type ProcessStep,
} from '../data/howWeWork';
import '../styles/pages/HowWeWorkPage.css';

function RoadStepCard({
  step,
  rightOnly = false,
}: {
  step: ProcessStep;
  rightOnly?: boolean;
}) {
  return (
    <div className={rightOnly ? 'road-step road-step--right-only' : 'road-step'}>
      <article className="road-card">
        <div className="road-card-header">
          <span className="road-step-number">{step.number}</span>
          <h2 className="road-step-title">{step.title}</h2>
        </div>
        <p className="road-step-desc">{step.description}</p>
      </article>
      <div className="road-connector" aria-hidden="true" />
      <div className="road-node" aria-hidden="true">
        <span className="road-node-dot" />
      </div>
    </div>
  );
}

export default function HowWeWorkPage() {
  const [step1, step2, step3, step4, step5, step6, step7] = PROCESS_STEPS;
  const { ref, onMouseMove, onMouseLeave } = useMouseGrid<HTMLElement>();

  return (
    <section
      ref={ref}
      className="how-page interactive-grid-bg"
      aria-labelledby="how-heading"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <div className="how-container">
        <div className="how-layout">
          {/* Left: Heading + Winding Road Process */}
          <div className="how-road-col">
            <p className="how-eyebrow">{HOW_WE_WORK_HEADER.eyebrow}</p>
            <h1 id="how-heading" className="how-heading">
              {HOW_WE_WORK_HEADER.headingLine1}
              <br />
              {HOW_WE_WORK_HEADER.headingLine2}
            </h1>

            <div className="how-road" aria-label="Engineering process steps">
              {/* Row 1: Left to Right (01 -> 02) */}
              <div className="road-row road-row--connected">
                <RoadStepCard step={step1} />
                <RoadStepCard step={step2} />
              </div>

              {/* Row 2: Right to Left (04 <- 03), curved bend down on right */}
              <div className="road-row road-row--connected">
                <div className="road-bend road-bend--right" aria-hidden="true" />
                <RoadStepCard step={step4} />
                <RoadStepCard step={step3} />
              </div>

              {/* Row 3: Left to Right (05 -> 06), curved bend down on left */}
              <div className="road-row road-row--connected">
                <div className="road-bend road-bend--left" aria-hidden="true" />
                <RoadStepCard step={step5} />
                <RoadStepCard step={step6} />
              </div>

              {/* Row 4: Right-aligned end step (07), curved bend down on right */}
              <ScrollExpand>
                <div className="road-row road-row--end">
                  <div className="road-bend road-bend--right" aria-hidden="true" />
                  <RoadStepCard step={step7} rightOnly />
                </div>
              </ScrollExpand>
            </div>
          </div>

          {/* Right: Fixed/Sticky Column — Our Engineering Formula */}
          <aside className="how-formula-col" aria-label="Our Engineering Formula">
            <div className="how-formula-card">
              <p className="how-formula-eyebrow">
                {ENGINEERING_FORMULA.title}
              </p>

              <div className="how-formula-stack">
                {ENGINEERING_FORMULA.parts.map((part, index) => (
                  <Fragment key={part.label}>
                    <div className="how-formula-box">
                      <p className="how-formula-box-label">{part.label}</p>
                      <p className="how-formula-box-sub">{part.sub}</p>
                    </div>
                    {index < ENGINEERING_FORMULA.parts.length - 1 && (
                      <div className="how-formula-operator" aria-hidden="true">
                        <span className="how-formula-operator-line" />
                        <span>+</span>
                        <span className="how-formula-operator-line" />
                      </div>
                    )}
                  </Fragment>
                ))}

                <div className="how-formula-operator" aria-label="equals">
                  <span className="how-formula-operator-line" />
                  <span>=</span>
                  <span className="how-formula-operator-line" />
                </div>

                <div className="how-formula-result">
                  <p className="how-formula-result-label">
                    {ENGINEERING_FORMULA.result.label}
                  </p>
                  <p className="how-formula-result-sub">
                    {ENGINEERING_FORMULA.result.sub}
                  </p>
                </div>
              </div>

              <p className="how-formula-note">
                {ENGINEERING_FORMULA.philosophy}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
