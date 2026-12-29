"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Check } from "lucide-react";

export type WorkflowStage = {
  id: string;
  step: string;
  shortLabel: string;
  filename: string;
  stateLabel: string;
  lines: ReadonlyArray<{
    num: string;
    tokens: ReadonlyArray<{
      kind?: "kw" | "em" | "key" | "str" | "muted";
      text: string;
    }>;
    indent?: boolean;
  }>;
  result: string;
};

export const workflowStages: ReadonlyArray<WorkflowStage> = [
  {
    id: "challenge",
    step: "01",
    shortLabel: "Challenge",
    filename: "01-discovery.ts",
    stateLabel: "listening",
    lines: [
      {
        num: "01",
        tokens: [{ kind: "muted", text: "// understand the real bottleneck first" }],
      },
      {
        num: "02",
        tokens: [
          { kind: "kw", text: "const" },
          { text: " brief = " },
          { kind: "em", text: "mapProblem" },
          { text: "({" },
        ],
      },
      {
        num: "03",
        indent: true,
        tokens: [
          { kind: "key", text: "focus" },
          { text: ": " },
          { kind: "str", text: '"manual enquiries"' },
          { text: "," },
        ],
      },
      {
        num: "04",
        indent: true,
        tokens: [
          { kind: "key", text: "audience" },
          { text: ": " },
          { kind: "str", text: '"mobile-first buyers"' },
          { text: "," },
        ],
      },
      {
        num: "05",
        indent: true,
        tokens: [
          { kind: "key", text: "scope" },
          { text: ": " },
          { kind: "str", text: '"clear milestones"' },
          { text: "," },
        ],
      },
      { num: "06", tokens: [{ text: "});" }] },
    ],
    result: "Business challenge defined before writing code.",
  },
  {
    id: "engineering",
    step: "02",
    shortLabel: "Engineering",
    filename: "02-build-system.ts",
    stateLabel: "building",
    lines: [
      {
        num: "01",
        tokens: [{ kind: "muted", text: "// shape a practical, maintainable system" }],
      },
      {
        num: "02",
        tokens: [
          { kind: "kw", text: "const" },
          { text: " system = " },
          { kind: "em", text: "build" },
          { text: "(brief, {" },
        ],
      },
      {
        num: "03",
        indent: true,
        tokens: [
          { kind: "key", text: "stack" },
          { text: ": [" },
          { kind: "str", text: '"web"' },
          { text: ", " },
          { kind: "str", text: '"automation"' },
          { text: "]," },
        ],
      },
      {
        num: "04",
        indent: true,
        tokens: [
          { kind: "key", text: "quality" },
          { text: ": " },
          { kind: "str", text: '"accessible & fast"' },
          { text: "," },
        ],
      },
      {
        num: "05",
        indent: true,
        tokens: [
          { kind: "key", text: "security" },
          { text: ": " },
          { kind: "str", text: '"validated inputs"' },
          { text: "," },
        ],
      },
      { num: "06", tokens: [{ text: "});" }] },
    ],
    result: "Thoughtful engineering tailored to the scope.",
  },
  {
    id: "progress",
    step: "03",
    shortLabel: "Progress",
    filename: "03-hand-off.ts",
    stateLabel: "ready",
    lines: [
      {
        num: "01",
        tokens: [{ kind: "muted", text: "// test, launch, and hand over cleanly" }],
      },
      {
        num: "02",
        tokens: [{ kind: "kw", text: "await" }, { text: " system.launch({" }],
      },
      {
        num: "03",
        indent: true,
        tokens: [
          { kind: "key", text: "ownership" },
          { text: ": " },
          { kind: "str", text: '"your accounts"' },
          { text: "," },
        ],
      },
      {
        num: "04",
        indent: true,
        tokens: [
          { kind: "key", text: "docs" },
          { text: ": " },
          { kind: "str", text: '"clear hand-off"' },
          { text: "," },
        ],
      },
      {
        num: "05",
        indent: true,
        tokens: [
          { kind: "key", text: "support" },
          { text: ": " },
          { kind: "str", text: '"post-launch window"' },
          { text: "," },
        ],
      },
      { num: "06", tokens: [{ text: "});" }] },
    ],
    result: "Ready for real customers and steady progress.",
  },
];

function renderToken(
  token: { kind?: "kw" | "em" | "key" | "str" | "muted"; text: string },
  i: number,
) {
  if (token.kind === "kw") return <b key={i}>{token.text}</b>;
  if (token.kind === "em") return <em key={i}>{token.text}</em>;
  if (token.kind === "key") return <i key={i}>{token.text}</i>;
  if (token.kind === "str") return <strong key={i}>{token.text}</strong>;
  if (token.kind === "muted")
    return (
      <span className="code-muted" key={i}>
        {token.text}
      </span>
    );
  return <span key={i}>{token.text}</span>;
}

export function WorkflowPreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const stage = workflowStages[activeIndex];

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % workflowStages.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + workflowStages.length) % workflowStages.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = workflowStages.length - 1;
    }
    if (nextIndex === null) return;
    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div
      className="hero-visual"
      aria-label="Illustrative three-step workflow preview: business challenge, thoughtful engineering, and business progress"
    >
      <div className="code-window">
        <div className="code-window-bar">
          <span className="window-lights" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="window-label">{stage.filename}</span>
          <span className="window-state">
            <span className="status-dot" aria-hidden="true" /> {stage.stateLabel}
          </span>
        </div>

        <div
          className="workflow-steps"
          role="tablist"
          aria-label="KimTech project approach"
        >
          {workflowStages.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`workflow-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`workflow-panel-${item.id}`}
                tabIndex={isActive ? 0 : -1}
                className={`workflow-step-tab${isActive ? " is-active" : ""}`}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                <span className="workflow-step-num">{item.step}</span>
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>

        <div
          id={`workflow-panel-${stage.id}`}
          role="tabpanel"
          aria-labelledby={`workflow-tab-${stage.id}`}
          className="code-body workflow-panel"
          key={stage.id}
        >
          {stage.lines.map((line) => (
            <div
              className={`code-line${line.indent ? " code-indent" : ""}`}
              key={line.num}
            >
              <span className="line-number">{line.num}</span>
              <span>{line.tokens.map(renderToken)}</span>
            </div>
          ))}
          <div className="code-result">
            <span className="result-check">
              <Check size={14} aria-hidden="true" />
            </span>
            <span>{stage.result}</span>
          </div>
        </div>

        <div className="code-window-caption">
          <span>Illustrative workflow preview</span>
          <span>KimTech / Nairobi</span>
        </div>
      </div>
      <div className="orbit-note orbit-note-top">Built around your goals</div>
      <div className="orbit-note orbit-note-bottom">Practical systems, not noise</div>
    </div>
  );
}
