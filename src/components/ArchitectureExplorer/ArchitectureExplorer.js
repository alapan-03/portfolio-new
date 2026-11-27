import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  architectureScenarios,
  getModeNodes,
  resolveScenarioMode,
} from "../../data/architectureScenarios";
import "./ArchitectureExplorer.css";

function ServiceNode({ node, selected, onSelect }) {
  return (
    <button
      type="button"
      className={`system-node system-node--${node.type} system-node--${node.tone || "neutral"} ${selected ? "is-selected" : ""}`}
      onClick={() => onSelect(node.id)}
      aria-pressed={selected}
      aria-label={`${node.title}. ${node.description}`}
    >
      <span className="system-node-type">{node.type}</span>
      <strong>{node.title}</strong>
      <p>{node.description}</p>
      {node.items && <span className="system-node-items" aria-hidden="true">{node.items.map((item, index) => <i key={`${item}-${index}`}>{item}</i>)}</span>}
      {node.badges && <span className="system-node-badges">{node.badges.map((badge, index) => <i key={`${badge}-${index}`}>{badge}</i>)}</span>}
    </button>
  );
}

function FlowConnector({ style = "solid", motion }) {
  return (
    <span className={`flow-connector flow-connector--${style} ${motion ? "flow-connector--motion" : ""}`} aria-hidden="true">
      <i />
    </span>
  );
}

function ArchitectureFlow({ flow, selectedNodeId, onSelectNode, motion }) {
  return (
    <div className="system-flow">
      <p className="system-flow-label">{flow.label}</p>
      <div className="system-flow-track">
        {flow.steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <ServiceNode node={step} selected={selectedNodeId === step.id} onSelect={onSelectNode} />
            {index < flow.steps.length - 1 && <FlowConnector style={flow.connector || "solid"} motion={motion} />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function ArchitecturePanel({ panel, selectedNodeId, onSelectNode, motion }) {
  return (
    <article className={`architecture-panel architecture-panel--${panel.state || "neutral"}`}>
      <header className="architecture-panel-head">
        <span>{panel.label}</span>
        <p>{panel.annotation}</p>
      </header>
      <div className="architecture-panel-flows">
        {panel.flows.map((flow) => (
          <ArchitectureFlow
            key={flow.label}
            flow={flow}
            selectedNodeId={selectedNodeId}
            onSelectNode={onSelectNode}
            motion={motion}
          />
        ))}
      </div>
      {panel.supporting && (
        <div className="supporting-systems" aria-label="Supporting systems">
          <span>Supporting systems</span>
          <div>{panel.supporting.map((item) => <ServiceNode key={item.id} node={item} selected={selectedNodeId === item.id} onSelect={onSelectNode} />)}</div>
        </div>
      )}
    </article>
  );
}

function ScenarioNavigation({ activeId, onSelect }) {
  const refs = useRef([]);

  const handleKeyDown = (event, currentIndex) => {
    const lastIndex = architectureScenarios.length - 1;
    let nextIndex = currentIndex;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") nextIndex = currentIndex === lastIndex ? 0 : currentIndex + 1;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") nextIndex = currentIndex === 0 ? lastIndex : currentIndex - 1;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = lastIndex;
    else return;

    event.preventDefault();
    const scenario = architectureScenarios[nextIndex];
    onSelect(scenario.id);
    refs.current[nextIndex]?.focus();
  };

  return (
    <nav className="scenario-navigation" aria-label="Architecture scenarios" role="tablist" aria-orientation="vertical">
      {architectureScenarios.map((scenario, index) => (
        <button
          key={scenario.id}
          ref={(element) => { refs.current[index] = element; }}
          type="button"
          role="tab"
          id={`scenario-tab-${scenario.id}`}
          aria-selected={activeId === scenario.id}
          aria-controls="architecture-scenario-panel"
          tabIndex={activeId === scenario.id ? 0 : -1}
          className={activeId === scenario.id ? "scenario-tab is-active" : "scenario-tab"}
          onClick={() => onSelect(scenario.id)}
          onKeyDown={(event) => handleKeyDown(event, index)}
        >
          <span>{scenario.number}</span>
          <strong>{scenario.navLabel}</strong>
          <small>{scenario.project}</small>
        </button>
      ))}
    </nav>
  );
}

function NodeInspector({ node }) {
  if (!node) return null;
  return (
    <aside className="node-inspector" aria-live="polite">
      <div className="node-inspector-title">
        <span>Selected component</span>
        <strong>{node.title}</strong>
      </div>
      <dl>
        <div><dt>Responsibility</dt><dd>{node.detail.responsibility}</dd></div>
        <div><dt>Why it exists</dt><dd>{node.detail.why}</dd></div>
        <div><dt>Failure mode</dt><dd>{node.detail.failure}</dd></div>
        <div><dt>Trade-off</dt><dd>{node.detail.tradeoff}</dd></div>
      </dl>
    </aside>
  );
}

function OutcomeMetrics({ outcome }) {
  if (!outcome.metrics) return null;
  return (
    <div className="outcome-metrics" aria-label="Outcome metrics">
      {outcome.metrics.map((metric) => (
        <div key={metric.label}><span>{metric.label}</span><strong>{metric.value}</strong><small>{metric.unit}</small></div>
      ))}
    </div>
  );
}

export default function ArchitectureExplorer() {
  const [scenarioId, setScenarioId] = useState(architectureScenarios[0].id);
  const [modeId, setModeId] = useState(architectureScenarios[0].defaultMode);
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [motion, setMotion] = useState(() => (
    typeof window === "undefined"
      || !window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
  ));

  const scenario = useMemo(
    () => architectureScenarios.find((item) => item.id === scenarioId) || architectureScenarios[0],
    [scenarioId],
  );
  const mode = useMemo(() => resolveScenarioMode(scenario, modeId), [scenario, modeId]);
  const nodes = useMemo(() => getModeNodes(mode), [mode]);
  const selectedNode = nodes.find((item) => item.id === selectedNodeId) || nodes[0];

  useEffect(() => {
    setSelectedNodeId(nodes[0]?.id || null);
  }, [nodes]);

  const selectScenario = (nextScenarioId) => {
    const nextScenario = architectureScenarios.find((item) => item.id === nextScenarioId);
    if (!nextScenario) return;
    setScenarioId(nextScenario.id);
    setModeId(nextScenario.defaultMode);
  };

  return (
    <section className="architecture-explorer" id="architecture" aria-labelledby="architecture-explorer-title">
      <div className="architecture-explorer-shell">
        <header className="architecture-explorer-heading" data-reveal>
          <p className="section-kicker section-kicker--light"><span />System design / engineering case studies</p>
          <div>
            <h2 id="architecture-explorer-title">Inside the systems I&apos;ve engineered.</h2>
            <p>Explore the architecture, failure modes, and engineering decisions behind my production work and independent products.</p>
          </div>
        </header>

        <div className="architecture-explorer-body">
          <ScenarioNavigation activeId={scenario.id} onSelect={selectScenario} />

          <div
            className="architecture-workspace"
            id="architecture-scenario-panel"
            role="tabpanel"
            aria-labelledby={`scenario-tab-${scenario.id}`}
          >
            <header className="scenario-header">
              <div>
                <p><span>{scenario.number}</span>{scenario.project} · {scenario.domain}</p>
                <h3>{scenario.title}</h3>
                <div className="scenario-summary"><span>System behavior</span><p>{scenario.summary}</p></div>
              </div>
              <button type="button" className="motion-toggle" onClick={() => setMotion((value) => !value)} aria-pressed={motion}>
                <span className={motion ? "is-on" : ""} />Motion {motion ? "on" : "off"}
              </button>
            </header>

            <div className="scenario-controls" aria-label="Diagram view">
              {scenario.modes.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={mode.id === item.id ? "is-active" : ""}
                  aria-pressed={mode.id === item.id}
                  onClick={() => setModeId(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className={`architecture-canvas ${motion ? "motion-enabled" : "motion-disabled"}`} data-panel-count={mode.panels.length}>
              {mode.panels.map((panel) => (
                <ArchitecturePanel
                  key={panel.id}
                  panel={panel}
                  selectedNodeId={selectedNode?.id}
                  onSelectNode={setSelectedNodeId}
                  motion={motion}
                />
              ))}
            </div>

            <NodeInspector node={selectedNode} />

            <div className="architecture-outcome">
              <div>
                <span>{scenario.outcome.label}</span>
                <p>{scenario.outcome.text}</p>
              </div>
              <OutcomeMetrics outcome={scenario.outcome} />
            </div>

            <div className="architecture-concepts" aria-label="Technical concepts">
              {scenario.concepts.map((concept) => <span key={concept}>{concept}</span>)}
            </div>

            <details className="architecture-details">
              <summary>Technical details and evidence boundaries</summary>
              <ul>{scenario.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
