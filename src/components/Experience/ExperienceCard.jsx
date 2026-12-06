import React from 'react';

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

const isPresent = (value) => value.trim().toLowerCase() === 'present';

// "Mar 2026" -> { year: 2026, month: 2 }, "2026" -> { year: 2026, month: null }.
const parseDate = (value) => {
  if (isPresent(value)) return { present: true };
  const match = value.trim().match(/^(?:([A-Za-z]{3})[a-z]*\.?\s+)?(\d{4})$/);
  if (!match) return null;
  const month = match[1] ? MONTHS.indexOf(match[1].toLowerCase()) : -1;
  return { year: Number(match[2]), month: month >= 0 ? month : null, present: false };
};

// Sortable month index; "Present" sorts after everything.
const toIndex = (date, edge) => {
  if (!date) return null;
  if (date.present) return Infinity;
  return date.year * 12 + (date.month ?? (edge === 'start' ? 0 : 11));
};

const parseRange = (time = '') => {
  const [startText, endText = ''] = time.split(/\s[-–—]\s/).map((part) => part.trim());
  const start = parseDate(startText);
  const end = parseDate(endText);
  return {
    startText,
    endText,
    start,
    end,
    isCurrent: Boolean(end?.present),
    startIndex: toIndex(start, 'start'),
    endIndex: toIndex(end, 'end'),
  };
};

const machineDate = (date) => (
  date && !date.present
    ? `${date.year}${date.month != null ? `-${String(date.month + 1).padStart(2, '0')}` : ''}`
    : undefined
);

const DateRange = ({ range }) => (
  <>
    <time dateTime={machineDate(range.start)}>{range.startText}</time>
    <span aria-hidden="true">–</span>
    {range.isCurrent ? (
      <span className="experience-present">Present</span>
    ) : (
      <time dateTime={machineDate(range.end)}>{range.endText}</time>
    )}
  </>
);

/**
 * A timeline entry. Pass a single role (title, location, time, description)
 * or `roles` — overlapping roles held at the same time. Concurrent roles
 * branch off the main line and merge back into it.
 */
const ExperienceCard = ({ title, location, time, description, roles }) => {
  const isConcurrent = Array.isArray(roles) && roles.length > 1;
  let range = parseRange(time);

  if (isConcurrent) {
    const ranges = roles.map((role) => parseRange(role.time)).filter((r) => r.startIndex != null && r.endIndex != null);
    const earliest = ranges.reduce((a, b) => (b.startIndex < a.startIndex ? b : a));
    const latest = ranges.reduce((a, b) => (b.endIndex > a.endIndex ? b : a));
    range = parseRange(`${earliest.startText} - ${latest.endText}`);
  }

  const classes = ['experience-entry', range.isCurrent && 'is-current', isConcurrent && 'is-concurrent']
    .filter(Boolean)
    .join(' ');
  const timeLabel = `${range.startText} to ${range.endText}`;

  return (
    <li className={classes}>
      <p className="experience-time" aria-label={timeLabel}>
        <DateRange range={range} />
      </p>
      <span className="experience-node" aria-hidden="true" />
      {isConcurrent ? (
        <div className="experience-content experience-concurrent" role="group" aria-label={`Concurrent roles, ${timeLabel}`}>
          <p className="experience-concurrent-label">Concurrent roles</p>
          <ol className="experience-concurrent-list">
            {roles.map((role) => {
              const roleRange = parseRange(role.time);
              return (
                <li className="experience-role" key={`${role.title}-${role.time}`}>
                  <span className="experience-role-node" aria-hidden="true" />
                  <article aria-label={`${role.title} at ${role.location}`}>
                    <p className="experience-role-time" aria-label={`${roleRange.startText} to ${roleRange.endText}`}>
                      <DateRange range={roleRange} />
                    </p>
                    <h2 className="experience-title">{role.title}</h2>
                    <p className="experience-location">{role.location}</p>
                    <p className="experience-description">{role.description}</p>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      ) : (
        <article className="experience-content" aria-label={`${title} at ${location}`}>
          <h2 className="experience-title">{title}</h2>
          <p className="experience-location">{location}</p>
          <p className="experience-description">{description}</p>
        </article>
      )}
    </li>
  );
};

export default ExperienceCard;
