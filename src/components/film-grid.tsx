"use client";
import { useState } from "react";
import { content } from "@/content/portfolio";
import { Preview } from "./media";
import { TransitionLink } from "./navigation";
const filters = ["All films", ...new Set(content.films.map((f) => f.type))];
export function FilmGrid() {
  const [filter, setFilter] = useState("All films");
  const films = content.films.filter(
    (f) => filter === "All films" || f.type === filter,
  );
  return (
    <>
      <div className="filter-bar" aria-label="Filter films">
        {filters.map((item) => (
          <button
            key={item}
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {films.length} projects shown
      </p>
      <div className="film-grid">
        {films.map((film) => (
          <article key={film.slug} className="film-card">
            <TransitionLink href={`/film/${film.slug}`}>
              <div className="film-card-image">
                <Preview
                  src={film.preview}
                  poster={film.image}
                  alt={film.alt}
                  hover
                />
                <span className="card-view">View film ↗</span>
              </div>
              <div className="project-meta">
                <span>{film.type}</span>
                <span>{film.year}</span>
              </div>
              <h3>{film.title}</h3>
              <p>{film.logline}</p>
              <span className="project-role">{film.role}</span>
            </TransitionLink>
          </article>
        ))}
      </div>
    </>
  );
}
