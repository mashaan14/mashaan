import React from "react";

const ME = "M. Alshammari";

// "Dec 2023" -> "2023-12" for the <time> element.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const machineDate = (date) => {
  const [month, year] = date.split(" ");
  const index = MONTHS.indexOf(month);
  return index >= 0 ? `${year}-${String(index + 1).padStart(2, "0")}` : year;
};

// Bold the site owner's name inside the author list.
const Authors = ({ authors }) => {
  const parts = authors.split(ME);
  return parts.map((part, index) => (
    <React.Fragment key={index}>
      {part}
      {index < parts.length - 1 && <strong>{ME}</strong>}
    </React.Fragment>
  ));
};

/**
 * One publication on the timeline. Uses the Experience timeline's entry,
 * date and dot classes so it lines up with the Experience and Education pages.
 */
const PublicationCard = ({ date, online, authors, title, venue, details, links = [] }) => (
  <li className="experience-entry">
    <p className="experience-time research-time">
      <time dateTime={machineDate(date)}>{date}</time>
      {online && <span className="research-online">Online {online}</span>}
    </p>
    <span className="experience-node" aria-hidden="true" />
    <article className="experience-content" aria-label={title}>
      <p className="research-authors"><Authors authors={authors} /></p>
      <h2 className="experience-title research-title">{title}</h2>
      <p className="experience-location research-venue">
        {venue}
        {details && <span className="research-details">, {details}</span>}
      </p>
      {links.length > 0 && (
        <div className="research-links">
          {links.map((link, index) => (
            <React.Fragment key={link.label}>
              {index > 0 && <span className="research-link-sep" aria-hidden="true">·</span>}
              <a className="research-link" href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
                <span aria-hidden="true"> ↗</span>
                <span className="visually-hidden"> for {title} (opens in a new tab)</span>
              </a>
            </React.Fragment>
          ))}
        </div>
      )}
    </article>
  </li>
);

export default PublicationCard;
