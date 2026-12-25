import React from "react";

const BarChart = ({ title, bars, note }) => {
  const max = Math.max(...bars.map((bar) => bar.value));
  return (
    <figure className="chart">
      <figcaption>{title}</figcaption>
      <dl>
        {bars.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <span
                className="bar"
                style={{ width: `calc((100% - 72px) * ${value / max})` }}
              />
              {value.toLocaleString("en-US")}
            </dd>
          </div>
        ))}
      </dl>
      <p>{note}</p>
    </figure>
  );
};

const Project = ({ title, summary, chart, links }) => (
  <article className="project">
    <div>
      <h3>{title}</h3>
      <p>{summary}</p>
      <p className="actions">
        {links.map((link, i) => (
          <a
            key={link.url}
            href={link.url}
            className={i === 0 ? "button" : undefined}
          >
            {link.label}
          </a>
        ))}
      </p>
    </div>
    {chart ? <BarChart {...chart} /> : null}
  </article>
);

export default Project;
