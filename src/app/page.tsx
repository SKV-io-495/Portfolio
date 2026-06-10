"use client";

import React, { useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";
import LanguageToggle from "@/components/LanguageToggle";
import ProjectCard from "@/components/ProjectCard";
import Terminal from "@/components/Terminal";
import TechGrid from "@/components/TechGrid";
import ContactForm from "@/components/ContactForm";

const translations = {
  en: {
    role: "Full-Stack & Cloud DevOps Engineer",
    edu: "ABV-IIITM Gwalior • Integrated M.Tech (CSE)",
    status: "Open to SDE Opportunities in Japan",
    aboutText: "I specialize in building cloud-native, end-to-end applications. Experienced in designing microservice architectures, CI/CD automation pipelines, and robust TypeScript web apps.",
    targetJapanTitle: "Targeting SDE Roles in Japan 🇯🇵",
    targetJapanText: "Actively seeking opportunities in Tokyo/Kyoto. Passionate about Japan's tech scene and highly motivated to contribute to global engineering teams.",
    langSkills: "Language Skills",
    langEnglish: "English: Fluent (Professional)",
    langJapanese: "Japanese: Conversational (Learning)",
    resumeBtn: "View Resume (PDF)",
    footerText: "Designed & Engineered by Sumit Verma • © 2026",
    alfredTitle: "Alfred-AI — RAG-Powered Assistant",
    alfredDesc: "A modern, text-only Retrieval-Augmented Generation chat assistant fetching real-time context from Wikipedia, News API, and Reddit. Built with memory management, LangSmith cost tracking, and Docker-ready scaling configurations.",
    nikeTitle: "Nike Store — E-Commerce Platform",
    nikeDesc: "Full-featured, responsive e-commerce application demonstrating proficiency in full-stack, type-safe development. Features include server-side rendering, Neon PostgreSQL DB, Drizzle ORM, and Zustand state management."
  },
  jp: {
    role: "フルスタック & クラウドDevOpsエンジニア",
    edu: "ABV-IIITM Gwalior • コンピュータサイエンス統合修士課程",
    status: "日本国内のSDE職種を積極志望中",
    aboutText: "クラウドネイティブなエンドツーエンド開発を専門としています。マイクロサービス設計、CI/CD自動化パイプライン、TypeScriptによる堅牢なWebアプリケーション構築の実績があります。",
    targetJapanTitle: "日本でのエンジニアキャリア 🇯🇵",
    targetJapanText: "東京や京都などの開発チームにて、バックエンド・インフラ構築を含めたSDEとしての就業を強く志望しています。",
    langSkills: "語学能力",
    langEnglish: "英語: 流暢（ビジネスレベル）",
    langJapanese: "日本語: 日常会話レベル（意欲的に学習中）",
    resumeBtn: "履歴書（PDF）を表示",
    footerText: "設計・開発：隅田 ヴァルマ（Sumit Verma） • © 2026",
    alfredTitle: "Alfred-AI — RAG搭載AIアシスタント",
    alfredDesc: "Wikipedia、ニュースAPI、Redditからリアルタイムコンテキストを検索・要約するRAGアシスタント。メモリ管理、LangSmithを用いたコスト監視、Dockerコンテナ設計を実装。",
    nikeTitle: "Nike Store — ECプラットフォーム",
    nikeDesc: "Next.jsによるSSR、Neon PostgreSQL、Drizzle ORM、Zustandによるクライアント状態管理を備えた、フル機能のレスポンシブEコマースWebアプリ。"
  }
};

export default function Home() {
  const [language, setLanguage] = useState<"en" | "jp">("en");
  const t = translations[language];

  // User details
  const profileImage = "https://avatars.githubusercontent.com/u/122828689?v=4";
  const resumeUrl = "https://drive.google.com/file/d/1BfhEsfFXxx8Bv2C-qPly1C2Ff6J3RzUL/view?usp=sharing";
  const linkedinUrl = "https://www.linkedin.com/in/sumitverma-495t0f/";
  const githubUrl = "https://github.com/SKV-io-495";

  return (
    <div className={styles.pageContainer}>
      <header className={styles.header}>
        <div className={styles.logoArea}>
          <span className={styles.logoText}>SV</span>
          <span className={styles.logoDot}></span>
        </div>
        <LanguageToggle language={language} setLanguage={setLanguage} />
      </header>

      <main className="grid-container">
        {/* Hero Tile (Span 2 columns) */}
        <div className="bento-card span-2-cols">
          <div className={styles.heroFlex}>
            <div className={styles.avatarWrapper}>
              <img
                src={profileImage}
                alt="Sumit Verma Profile"
                className={styles.avatar}
                width={96}
                height={96}
              />
              <span className={styles.statusPulse}></span>
            </div>
            <div className={styles.heroDetails}>
              <div className={styles.statusBadge}>
                <span className="pulsing-indicator"></span>
                <span className={styles.statusText}>{t.status}</span>
              </div>
              <h1 className={styles.name}>Sumit Verma</h1>
              <h2 className={`${styles.role} text-gradient`}>{t.role}</h2>
              <p className={styles.education}>{t.edu}</p>
            </div>
          </div>
          <p className={styles.aboutText}>{t.aboutText}</p>
        </div>

        {/* Japan-Specific Target Tile (Span 1 column) */}
        <div className="bento-card">
          <h3 className={styles.cardTitle}>{t.targetJapanTitle}</h3>
          <p className={styles.cardText}>{t.targetJapanText}</p>
          <div className={styles.langBlock}>
            <h4 className={styles.langHeader}>{t.langSkills}</h4>
            <ul className={styles.langList}>
              <li>{t.langEnglish}</li>
              <li>{t.langJapanese}</li>
            </ul>
          </div>
        </div>

        {/* Featured Project: Alfred-AI (Span 2 columns) */}
        <div className="bento-card span-2-cols">
          <ProjectCard
            title={t.alfredTitle}
            description={t.alfredDesc}
            tags={["FastAPI", "LangChain", "Next.js", "Docker", "GCP Cloud Run", "ChromaDB"]}
            githubUrl="https://github.com/SKV-io-495/Alfred-Assistant"
            liveUrl="https://alfred-assistant.vercel.app/"
            videoUrl="https://drive.google.com/file/d/180I7kAu0v2blqGuMLc5yticLmQIkEvzf/view?usp=sharing"
            isFeatured={true}
          />
        </div>

        {/* Terminal Widget (Span 1 column, Span 2 rows) */}
        <div className="bento-card span-2-rows">
          <Terminal language={language} />
        </div>

        {/* Featured Project: Nike Store (Span 2 columns) */}
        <div className="bento-card span-2-cols">
          <ProjectCard
            title={t.nikeTitle}
            description={t.nikeDesc}
            tags={["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Zustand", "TailwindCSS"]}
            githubUrl="https://github.com/SKV-io-495/nike-store"
            liveUrl="https://nike-store-smoky.vercel.app/"
            videoUrl="https://drive.google.com/file/d/1_Vfb3trYA-CONuYJ3lGqpYBYTCIQj-hO/view?usp=sharing"
            isFeatured={true}
          />
        </div>

        {/* Tech Stack (Span 2 columns) */}
        <div className="bento-card span-2-cols">
          <TechGrid language={language} />
        </div>

        {/* Contact Form (Span 1 column) */}
        <div className="bento-card">
          <ContactForm language={language} />
        </div>

        {/* Footer & Socials (Span 3 columns) */}
        <footer className="span-3-cols className={styles.footer}">
          <div className={styles.footerFlex}>
            <p className={styles.footerText}>{t.footerText}</p>
            <div className={styles.socials}>
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                GitHub
              </a>
              <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                LinkedIn
              </a>
              <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className={`${styles.socialLink} ${styles.resumeBtn}`}>
                {t.resumeBtn}
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
