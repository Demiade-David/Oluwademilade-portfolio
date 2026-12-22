"use client";

import { useState } from "react";

interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  number: string;
  accent: string;
  category: string;
}

interface ProjectGalleryProps {
  projects: Project[];
}

const categories = ["All", "Productivity", "Finance", "Education", "Weather"];

export default function ProjectGallery({ projects }: ProjectGalleryProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const visibleProjects = projects.filter((project) => {
    const matchesCategory =
      activeCategory === "All" || project.category === activeCategory;
    const searchableText = [
      project.title,
      project.description,
      project.category,
      ...project.tags,
    ]
      .join(" ")
      .toLocaleLowerCase();

    return matchesCategory && searchableText.includes(normalizedQuery);
  });

  return (
    <>
      <div className="project-toolbar">
        <label className="project-search">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects or tech"
            aria-label="Search projects by name, description, or technology"
          />
        </label>
        <div className="project-filters" role="group" aria-label="Filter projects">
          {categories.map((category) => {
            const count =
              category === "All"
                ? projects.length
                : projects.filter((project) => project.category === category).length;

            return (
              <button
                key={category}
                type="button"
                className="project-filter"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
                <span>{count}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="project-grid" aria-live="polite">
        {visibleProjects.map((project) => (
          <article
            className={`project-card project-${project.accent}`}
            key={project.title}
          >
            <div className="project-preview">
              <div className="preview-browser">
                <div className="preview-bar">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="preview-canvas">
                  <span className="preview-kicker">{project.tags[0]}</span>
                  <h3>{project.title}</h3>
                  <div className="preview-ui">
                    <div className="preview-pill" />
                    <div className="preview-pill short" />
                  </div>
                </div>
              </div>
            </div>
            <div className="project-info">
              <div className="project-number">{project.number}</div>
              <div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
                aria-label={`Visit ${project.title}`}
              >
                ↗
              </a>
            </div>
          </article>
        ))}
      </div>
      {visibleProjects.length === 0 && (
        <p className="project-empty">
          No projects match that search. Try another name, category, or technology.
        </p>
      )}
      <p className="project-result-count" aria-live="polite">
        Showing {visibleProjects.length}{" "}
        {visibleProjects.length === 1 ? "project" : "projects"}
        {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
        {normalizedQuery ? ` matching “${query.trim()}”` : ""}
      </p>
    </>
  );
}
