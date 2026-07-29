import React from "react";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="code-editor">

      {/* Top Bar */}
      <div className="editor-header">
        <div className="editor-buttons">
          <span className="red"></span>
          <span className="yellow"></span>
          <span className="green"></span>
        </div>

        <div className="file-name">
          📄 portfolio.js
        </div>
      </div>

      {/* Code */}
      <div className="editor-body">

        <div className="line">
          <span className="keyword">const</span>{" "}
          <span className="variable">developer</span>{" "}
          <span>=</span>{" "}
          <span className="bracket">{"{"}</span>
        </div>

        <div className="line indent">
          <span className="property">name</span>:
          <span className="string"> "Manasvi Dhamija"</span>,
        </div>

        <div className="line indent">
          <span className="property">role</span>:
          <span className="string"> "Full Stack Developer"</span>,
        </div>

        <div className="line indent">
          <span className="property">education</span>:
          <span className="string"> "B.Tech CSE"</span>,
        </div>

        <div className="line indent">
          <span className="property">university</span>:
          <span className="string"> "Chandigarh University"</span>,
        </div>

        <div className="line indent">
          <span className="property">passion</span>:
          <span className="string"> "AI + Web Development"</span>,
        </div>

        <div className="line indent">
          <span className="property">currentlyLearning</span>: [
        </div>

        <div className="line double-indent">
          <span className="string">"React"</span>,
        </div>

        <div className="line double-indent">
          <span className="string">"Node.js"</span>,
        </div>

        <div className="line double-indent">
          <span className="string">"Artificial Intelligence"</span>
        </div>

        <div className="line indent">],</div>

        <div className="line indent">
          <span className="property">availableForWork</span>:
          <span className="boolean"> true</span>,
        </div>

        <div className="line">
          <span className="bracket">{"}"}</span>

          <span className="cursor">|</span>
        </div>

      </div>

      {/* Tech Stack */}

      <div className="tech-stack">

        <span>React</span>
        <span>JavaScript</span>
        <span>Node.js</span>
        <span>Python</span>
        <span>Git</span>
        <span>MongoDB</span>
        <span>HTML</span>
        <span>CSS</span>

      </div>

    </div>
  );
};

export default Dashboard;