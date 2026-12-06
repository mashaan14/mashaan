import React from "react";
import ExperienceCard from "../Experience/ExperienceCard";
import useTimelineReveal from "../Experience/useTimelineReveal";
import "../Experience/Experience.css";

const Education = () => {
  const timelineRef = useTimelineReveal();

  return (
    <div className="experience-section">
      <h1 className="page-title">Education</h1>
      <ol className="experience-timeline" aria-label="Education history" ref={timelineRef}>
        <ExperienceCard
          title="PhD in Computer Science"
          location="The University of Sydney, Sydney, Australia"
          time="2017 - 2021"
          description="Focused on Artificial Intelligence, Machine Learning, and Human-Computer Interaction. Graduated with distinction."
          link="https://ses.library.usyd.edu.au/handle/2123/24091"
          linkLabel="Thesis"
        />
        <ExperienceCard
          title="Master of Science in Computer Science"
          location="King Fahd University of Petroleum and Minerals (KFUPM), Dhahran, Saudi Arabia"
          time="2013 - 2016"
          description="Focused on Artificial Intelligence, Machine Learning, and Human-Computer Interaction. Graduated with distinction."
          link="http://eprints.kfupm.edu.sa/139756/"
          linkLabel="Thesis"
        />
        <ExperienceCard
          title="Bachelor of Science in Computer Science"
          location="University of Hail, Hail, Saudi Arabia"
          time="2005 - 2010"
          description="Completed with Honors. Projects included a collaborative health tracker app and a full-stack news aggregation platform."
        />
      </ol>
    </div>
  );
};

export default Education;
