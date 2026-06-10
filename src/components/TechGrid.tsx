import React from "react";
import styles from "./TechGrid.module.css";

interface TechGridProps {
  language: "en" | "jp";
}

interface TechItem {
  name: string;
  category: "devops" | "backend" | "frontend";
}

// Inline SVGs for all technologies in the grid
const getTechIcon = (name: string) => {
  const n = name.toLowerCase();

  if (n.includes("docker")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.962 8.593c-2.42 0-4.381 1.96-4.381 4.38 0 .445.07.876.195 1.285H1.616c-.34 0-.616.275-.616.615V17.5c0 .34.275.615.616.615h14.887c2.42 0 4.38-1.96 4.38-4.38s-1.96-4.38-4.38-4.38h-2.541z" />
        <path d="M4.654 11.23h1.846v1.846H4.654zM7.115 11.23h1.847v1.846H7.115zM9.577 11.23H11.42v1.846H9.577zM7.115 8.769h1.847v1.846H7.115zM9.577 8.769H11.42v1.846H9.577zM12.038 8.769h1.847v1.846h-1.847zM9.577 6.308H11.42v1.846H9.577z" />
      </svg>
    );
  }
  if (n.includes("aws")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95C8.08 7.14 9.94 6 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11c1.56.1 2.78 1.41 2.78 2.96 0 1.65-1.35 3-3 3z" />
      </svg>
    );
  }
  if (n.includes("gcp") || n.includes("cloud run")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.35 10.04a7.5 7.5 0 10-14.7 0A6 6 0 106 20h13a5 5 0 00.35-9.96zM19 18H6c-2.2 0-4-1.8-4-4 0-2 1.5-3.8 3.6-4l1-.1.5-.9C8.1 7.1 10 6 12 6c2.6 0 4.9 1.9 5.4 4.4l.3 1.5 1.5.1c1.6.1 2.8 1.4 2.8 3 0 1.7-1.4 3-3 3zM12 9v5H8l4 4 4-4h-4V9z" />
      </svg>
    );
  }
  if (n.includes("pipelines") || n.includes("ci/cd")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M13 1.07a10.001 10.001 0 00-1 .01v1.94c.33-.01.66-.02 1-.02 3.86 0 7 3.14 7 7s-3.14 7-7 7a6.974 6.974 0 01-5-2.12v-1.76c.71-.55 1.2-1.38 1.2-2.32V8.4c0-1.66-1.34-3-3-3s-3 1.34-3 3v2.4c0 .94.49 1.77 1.2 2.32v5.3A9.99 9.99 0 0013 21c5.52 0 10-4.48 10-10S18.52 1.07 13 1.07zM7.2 8.4c0-.55.45-1 1-1s1 .45 1 1v2.4c0 .55-.45 1-1 1s-1-.45-1-1V8.4z" />
      </svg>
    );
  }
  if (n.includes("git") || n.includes("github")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.89 12.83a3.024 3.024 0 00-2.71 1.83l-4.14-1.38c-.02-.15-.05-.3-.09-.45.04-.15.07-.3.09-.45l4.14-1.38c.63 1.1 1.8 1.83 3.15 1.83 2 0 3.63-1.63 3.63-3.63S20.89 5.59 18.89 5.59a3.63 3.63 0 00-3.63 3.63c0 .15.03.3.09.45l-4.14 1.38A3.018 3.018 0 008.1 9.22a3.03 3.03 0 00-3.03 3.03c0 1.67 1.36 3.03 3.03 3.03a3 3 0 003.01-2.58l4.14 1.38c-.06.15-.09.3-.09.45 0 2 1.63 3.63 3.63 3.63s3.63-1.63 3.63-3.63c0-2-1.63-3.63-3.63-3.63z" />
      </svg>
    );
  }
  if (n.includes("python") || n.includes("fastapi")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14v2.5c0 .28-.22.5-.5.5h-1a.5.5 0 01-.5-.5V16h2zm0-4.5v3h-2v-3h2zm0-3.5v2h-2V8h2z" />
      </svg>
    );
  }
  if (n.includes("node.js")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L2 7.5v11L12 22l10-5.5v-11L12 2zm8 15.6l-8 4.4-8-4.4V8.4l8-4.4 8 4.4v9.2z" />
      </svg>
    );
  }
  if (n.includes("langchain") || n.includes("rag")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M17 7h-4v2h4c1.65 0 3 1.35 3 3s-1.35 3-3 3h-4v2h4c2.76 0 5-2.24 5-5s-2.24-5-5-5zm-6 8H7c-1.65 0-3-1.35-3-3s1.35-3 3-3h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-2zm-3-4h8v2H8v-2z" />
      </svg>
    );
  }
  if (n.includes("postgresql") || n.includes("neon")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C7.58 2 4 3.79 4 6v12c0 2.21 3.58 4 8 4s8-1.79 8-4V6c0-2.21-3.58-4-8-4zm6 6c0 .57-2.13 2-6 2S6 8.57 6 8V6c0 .57 2.13 2 6 2s6-1.43 6-2v2zm0 4c0 .57-2.13 2-6 2s-6-1.43-6-2v-2c0 .57 2.13 2 6 2s6-1.43 6-2v2zm0 4c0 .57-2.13 2-6 2s-6-1.43-6-2v-2c0 .57 2.13 2 6 2s6-1.43 6-2v2z" />
      </svg>
    );
  }
  if (n.includes("chromadb") || n.includes("vector")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 4h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 10h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 16h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4z" />
      </svg>
    );
  }
  if (n.includes("typescript")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 3v18h18V3H3zm8.3 14H9.6v-1.6h.8v-4h-.8V9.8h1.7v5.6h.8V17zm4.2 0h-2.1v-1.5c0-.6.4-1 1-1h1.1V13h-1.6v-1.6h2.1c.6 0 1 .4 1 1V15c.1.7-.5 2-1.5 2z" />
      </svg>
    );
  }
  if (n.includes("next.js") || n.includes("react")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.5 15.5L12 12 7.5 17.5v-11L12 12l4.5-5.5v11z" />
      </svg>
    );
  }
  if (n.includes("tailwindcss")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.005 17.004c-1.39 0-2.316-.704-2.778-2.112l-1.389 1.408c.925 1.878 2.314 2.816 4.167 2.816 3.704 0 6.481-2.816 6.481-6.563 0-3.282-2.315-5.634-5.556-5.634-3.24 0-5.555 2.352-5.555 5.634 0 .939.185 1.784.555 2.535l-1.389 1.408c-.74-.939-1.111-2.159-1.111-3.943 0-4.695 3.24-8.45 7.5-8.45s7.5 3.755 7.5 8.45-3.24 8.45-7.5 8.45z" />
      </svg>
    );
  }
  if (n.includes("css modules") || n.includes("css")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
      </svg>
    );
  }

  // Fallback dot
  return (
    <span className={styles.dot}></span>
  );
};

export default function TechGrid({ language }: TechGridProps) {
  const techStack: TechItem[] = [
    // DevOps
    { name: "Docker", category: "devops" },
    { name: "AWS", category: "devops" },
    { name: "GCP (Cloud Run)", category: "devops" },
    { name: "CI/CD Pipelines", category: "devops" },
    { name: "Git & GitHub", category: "devops" },
    // Backend
    { name: "Python (FastAPI)", category: "backend" },
    { name: "Node.js", category: "backend" },
    { name: "LangChain (RAG)", category: "backend" },
    { name: "PostgreSQL (Neon)", category: "backend" },
    { name: "ChromaDB / Vector DB", category: "backend" },
    // Frontend
    { name: "TypeScript", category: "frontend" },
    { name: "Next.js (React)", category: "frontend" },
    { name: "TailwindCSS", category: "frontend" },
    { name: "CSS Modules", category: "frontend" },
  ];

  const categories = [
    {
      id: "devops",
      title: language === "en" ? "DevOps & Cloud" : "DevOps & クラウド設計",
      color: styles.devopsColor
    },
    {
      id: "backend",
      title: language === "en" ? "Backend & AI" : "バックエンド & AI開発",
      color: styles.backendColor
    },
    {
      id: "frontend",
      title: language === "en" ? "Frontend & UI" : "フロントエンド & UI実装",
      color: styles.frontendColor
    }
  ];

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>
        {language === "en" ? "Core Tech Stack" : "主要スキル"}
      </h3>
      
      <div className={styles.categories}>
        {categories.map((cat) => (
          <div key={cat.id} className={styles.categoryBlock}>
            <h4 className={`${styles.categoryTitle} ${cat.color}`}>{cat.title}</h4>
            <div className={styles.grid}>
              {techStack
                .filter((item) => item.category === cat.id)
                .map((item) => (
                  <div key={item.name} className={styles.item}>
                    <span className={styles.iconWrapper}>
                      {getTechIcon(item.name)}
                    </span>
                    {item.name}
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
