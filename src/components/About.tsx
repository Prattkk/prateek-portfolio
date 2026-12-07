import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          AI Engineer with 3+ years of experience building agentic AI systems,
          LLM-powered data products, and financial data pipelines. Founding
          engineer on an agent-native investment research platform at Acephale
          Trading, a principal investment firm in Chicago, building LLM-based
          document extraction and automated research workflows. First author of
          PACT, a study of multi-agent LLM trading coordination under review at
          PAKDD 2027. Previously built a RAG advisory system at Wolters Kluwer
          that cut advisory turnaround by 25% across 500+ client accounts, and
          RAG semantic search at Upsleek Apparels that improved retrieval
          precision by 32%. MS in Business Analytics from Gies, UIUC (GPA 3.96).
          2x 1st Place at Gies competitions.
        </p>
      </div>
    </div>
  );
};

export default About;
