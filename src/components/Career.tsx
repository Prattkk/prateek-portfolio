import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Research Engineer</h4>
                <h5>Acephale Trading LLC · Chicago, IL</h5>
              </div>
              <h3>Aug 2026 – Present</h3>
            </div>
            <p>
              Founding engineer on an agent-native investment
              research platform at a Chicago principal investment
              firm. Design and build standalone data products
              shipped as versioned Python packages, LLM-based
              document extraction that converts unstructured
              financial documents into structured JSON validated
              through blind holdout evaluations and accuracy
              gates, and automated research and alerting workflows
              that connect third-party data providers through MCP.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Engineer (Client Practicum)</h4>
                <h5>Bosch Power Tools · Champaign, IL</h5>
              </div>
              <h3>Jan 2026 – May 2026</h3>
            </div>
            <p>
              Built an AI-enabled B2B customer validation system
              with Python FastAPI, React, and TypeScript that
              automates registration approvals through a multi-
              gate verification engine. Added human-in-the-loop
              admin review and automated email notifications,
              replacing a manual email-based approval process.
              Delivered end to end as a two-person team, from
              requirements to a live client demo.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Engineer (Client Practicum)</h4>
                <h5>Wolters Kluwer · Champaign, IL</h5>
              </div>
              <h3>Aug 2025 – Dec 2025</h3>
            </div>
            <p>
              Architected a Proactive AI Advisory System using
              GenAI, LLM pipelines, and prompt orchestration to
              shift tax/audit workflows from reactive Q&A to real-
              time strategic guidance. Designed AI advisory
              workflows mapping user intents, document triggers,
              and risk signals across 500+ client accounts,
              reducing advisory turnaround by 25%. Benchmarked
              Harvey AI, CoCounsel, and MindBridge to define
              explainability requirements and responsible AI
              adoption standards.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI/ML Engineer</h4>
                <h5>Upsleek Apparels Pvt Ltd · Noida, India</h5>
              </div>
              <h3>Oct 2024 – Jun 2025</h3>
            </div>
            <p>
              Engineered GenAI and RAG search workflows using
              LangChain, Hugging Face Sentence-BERT embeddings,
              and Pinecone vector indexes, enabling semantic
              search across 150K+ product, customer, inventory,
              and merchandising records. Improved product search
              and retrieval precision by 32% with hybrid keyword
              and dense-vector search, and integrated semantic
              search endpoints with Salesforce CRM REST APIs to
              speed up product, customer, and order lookups.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Associate</h4>
                <h5>WNS Global Services · Bengaluru, India</h5>
              </div>
              <h3>May 2022 – Oct 2024</h3>
            </div>
            <p>
              Promoted twice in 2.5 years; engineered Python and
              SQL predictive pipelines to identify data quality
              issues, SLA exceptions, and exception patterns.
              Applied statistical anomaly detection and root-cause
              analysis, reducing manual reporting workload by 30%
              across 10+ departments. Implemented enterprise data
              governance in Collibra across 1M+ records ensuring
              regulatory compliance and audit-readiness.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
