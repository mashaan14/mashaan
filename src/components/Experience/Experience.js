import React, { useEffect, useRef } from 'react';
import ExperienceCard from './ExperienceCard';
import './Experience.css';

export default function Experience() {
  const timelineRef = useRef(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!timeline || reduceMotion || !('IntersectionObserver' in window)) return undefined;

    timeline.classList.add('experience-motion-ready');
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    timeline.querySelectorAll('.experience-entry').forEach((entry) => observer.observe(entry));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="experience-section">
      <h1 className="page-title">Experience</h1>
      <ol className="experience-timeline" aria-label="Career history" ref={timelineRef}>
        <ExperienceCard
          title="Senior Engineer, AI Solutions"
          location="Qualcomm, Riyadh, Saudi Arabia"
          time="Mar 2026 - Present"
          description="As a Senior Engineer in AI Solutions, I support the delivery of Qualcomm’s AI100, AI200, and AI250 accelerators for data center use. I work on AI solutions built around these platforms, helping bring Qualcomm’s accelerator capabilities to a broad range of demanding applications."
        />
        <ExperienceCard
          title="Senior Data Scientist"
          location="SAB Bank, Riyadh, Saudi Arabia"
          time="Sep 2025 - Mar 2026"
          description="Owned the end-to-end BI pipeline, from ingesting data (Oracle, SQL Server) through transformation and validation to Tableau reporting layers. I also designed and deployed machine learning and optimization models in a highly regulated banking environment, supporting workforce planning, operational eﬃciency, and decision automation."
        />
        <ExperienceCard
          roles={[
            {
              title: 'Assistant Professor',
              location: 'University of Hail, Hail, Saudi Arabia',
              time: 'Jan 2021 - Sep 2025',
              description: 'Participated in lecturing, laboratory teaching, and curriculum design for multiple undergraduate and graduate computer science courses.',
            },
            {
              title: 'YouTube Creator',
              location: 'Self-employed, Riyadh, Saudi Arabia',
              time: 'Sep 2023 - Sep 2025',
              description: 'Creating YouTube videos about Python machine learning experiments with PyTorch and JAX. I also worked on machine learning research with researchers from the University of Sydney and KFUPM. Our research focuses on Graph Neural Networks (GNNs) and 3D reconstruction.',
            },
            {
              title: 'Curriculum Development Collaborator',
              location: 'Sydney Polytechnic Institute, Remote',
              time: 'Sep 2023 - Mar 2024',
              description: 'I was responsible for developing course outlines and planner documents for a new computer science undergraduate program offered by SPI, ensuring alignment with the Australian Qualifications Framework (AQF).',
            },
          ]}
        />
        <ExperienceCard
          title="Curriculum Development Collaborator"
          location="Sydney Polytechnic Institute, Sydney, Australia"
          time="Nov 2020 - Jan 2021"
          description="I designed and developed course materials for courses such as (Mathematics for Data Science) and (Artificial Intelligence and Innovation), as part of my curriculum development work for a Master of Data Science program at SPI."
        />
        <ExperienceCard
          title="System Engineer"
          location="SABIC, Jubail, Saudi Arabia"
          time="Aug 2010 - May 2012"
          description="I was part of a team that secures and maintains on-premises data center. We upgraded the servers and network switches during plant online operation. The process involves ordering the hardware ahead, planning the upgrade, and documenting the process for future reference."
        />
        <ExperienceCard
          title="Intern"
          location="Saudi Aramco, Dhahran, Saudi Arabia"
          time="Jun 2009 - Feb 2010"
          description="I completed an internship at Aramco's EXPEC ARC (Advanced Research Center). During that time, I developed an interface that populates the simulator output, which was large text files, into a database for interactive data access."
        />
      </ol>
    </div>
  );
}
