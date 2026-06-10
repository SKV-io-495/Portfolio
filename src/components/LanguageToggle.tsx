"use client";

import React from "react";
import styles from "./LanguageToggle.module.css";

interface LanguageToggleProps {
  language: "en" | "jp";
  setLanguage: (lang: "en" | "jp") => void;
}

export default function LanguageToggle({ language, setLanguage }: LanguageToggleProps) {
  return (
    <div className={styles.container}>
      <button
        onClick={() => setLanguage("en")}
        className={`${styles.button} ${language === "en" ? styles.active : ""}`}
        aria-label="Switch to English"
      >
        EN
      </button>
      <span className={styles.divider}>/</span>
      <button
        onClick={() => setLanguage("jp")}
        className={`${styles.button} ${language === "jp" ? styles.active : ""}`}
        aria-label="日本語に切り替え"
      >
        JP
      </button>
    </div>
  );
}
