import React from "react";

const TimelineCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <div className={`timeline-item ${item.side}`}>
      <div className={`timeline-card ${item.color}`}>
        <div className="timeline-icon">
          <Icon />
        </div>

        <div className="timeline-info">
          <div className={`year-badge ${item.color}`}>
            {item.year}
          </div>

          <h3>{item.title}</h3>
          <h4>{item.subtitle}</h4>
          <p>{item.description}</p>
        </div>
      </div>

      <div className={`timeline-dot ${item.color}`}></div>
    </div>
  );
};

export default TimelineCard;