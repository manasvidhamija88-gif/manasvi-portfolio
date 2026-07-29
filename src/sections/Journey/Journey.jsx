import React from "react";
import "./Journey.css";
import { journeyData } from "./journeyData";
import TimelineCard from "./TimelineCard";

const Journey = () => {
  return (
    <section className="journey-section" id="journey">
      <div className="journey-container">

        <div className="journey-heading">
          <span className="journey-tag">MY JOURNEY</span>

          <h2>
            Education <span>& Journey</span>
          </h2>

          <p>
            Every milestone represents growth, learning, and continuous
            improvement towards becoming a Full Stack Developer.
          </p>
        </div>

        <div className="timeline">

          <div className="timeline-line"></div>

          {journeyData.map((item) => (
            <TimelineCard key={item.id} item={item} />
          ))}

        </div>
      </div>
    </section>
  );
};

export default Journey;