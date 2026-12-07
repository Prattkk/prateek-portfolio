import "./styles/Metrics.css";

const metrics = [
  { value: "25%", label: "Advisory Turnaround Reduced", detail: "Wolters Kluwer" },
  { value: "32%", label: "Retrieval Precision Gain", detail: "RAG Semantic Search" },
  { value: "150K+", label: "Records Indexed", detail: "Vector Search, Upsleek" },
  { value: "1M+", label: "Records Governed", detail: "WNS Global Services" },
  { value: "36", label: "Evaluation Checks", detail: "SEC 13F Analysis System" },
  { value: "2x", label: "1st Place Wins", detail: "Gies Competitions 2026" },
];

const Metrics = () => {
  return (
    <div className="metrics-section section-container" id="metrics">
      <div className="metrics-container">
        <h2 className="title">Impact</h2>
        <div className="metrics-grid">
          {metrics.map((metric, index) => (
            <div className="metric-card" key={index}>
              <h3>{metric.value}</h3>
              <h4>{metric.label}</h4>
              <p>{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Metrics;
