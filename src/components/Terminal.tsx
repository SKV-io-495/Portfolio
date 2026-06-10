"use client";

import React, { useState, useEffect, useRef } from "react";
import styles from "./Terminal.module.css";

interface TerminalProps {
  language: "en" | "jp";
}

interface LogEntry {
  type: "input" | "output" | "error";
  text: string;
}

export default function Terminal({ language }: TerminalProps) {
  const [history, setHistory] = useState<LogEntry[]>([]);
  const [input, setInput] = useState("");
  const [booting, setBooting] = useState(true);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history, booting]);

  // Simulated Boot Sequence
  useEffect(() => {
    const bootLines = [
      "Initializing cloud-native workspace...",
      "Connecting vector DB endpoints (Chroma)... OK",
      "Deploying FastAPI serverless services... OK",
      "LangChain memory buffers allocated.",
      "Accessing ABV-IIITM Gwalior registry...",
      "Environment: Vercel Serverless / Render Free-Tier",
      "Target: SDE Roles (Tokyo, Japan / Remote)",
      "Ready. Type 'help' to begin."
    ];

    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < bootLines.length) {
        setHistory((prev) => [
          ...prev,
          { type: "output", text: `> ${bootLines[currentLine]}` }
        ]);
        currentLine++;
      } else {
        setBooting(false);
        clearInterval(interval);
      }
    }, 150);

    return () => clearInterval(interval);
  }, []);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newHistory = [...history, { type: "input" as const, text: `guest@skv-io:~$ ${cmd}` }];

    if (!trimmed) {
      setHistory(newHistory);
      return;
    }

    let output = "";
    let isError = false;

    switch (trimmed) {
      case "help":
        output = language === "en" 
          ? "Available commands:\n  about    - Learn about Sumit Verma\n  skills   - View core tech stack\n  neofetch - Display system information\n  contact  - Print contact credentials\n  clear    - Clear terminal screen"
          : "利用可能なコマンド:\n  about    - 経歴・自己紹介\n  skills   - 技術スタックの表示\n  neofetch - システム情報の表示\n  contact  - 連絡先情報の表示\n  clear    - 画面クリア";
        break;

      case "clear":
        setHistory([]);
        setInput("");
        return;

      case "about":
        output = language === "en"
          ? "Sumit Verma\n-----------\nRole: Full-Stack & Cloud DevOps Engineer\nEducation: ABV-Indian Institute of Information Technology and Management (ABV-IIITM) Gwalior\nBio: Passionate about cloud-native structures, automated CI/CD pipelines, and microservice engineering. Actively looking for SDE roles in Japan."
          : "氏名: 隅田 ヴァルマ (Sumit Verma)\n-----------\n職種: フルスタック & クラウドDevOpsエンジニア\n学歴: ABV-インド情報技術管理大学 (ABV-IIITM) Gwalior 卒業予定\n概要: クラウドネイティブ設計、CI/CD自動化、マイクロサービス開発を得意としています。日本国内のSDE職種を志望しています。";
        break;

      case "skills":
        output = language === "en"
          ? "Core Skills:\n  [Cloud/DevOps] AWS, GCP (Cloud Run, Cloud Build), Docker, CI/CD, Git\n  [Backend]      Python (FastAPI), Node.js, REST APIs, RAG (LangChain), Vector DBs\n  [Frontend]     TypeScript, Next.js (React), TailwindCSS, CSS Modules, HTML5/CSS3\n  [Database]     PostgreSQL (Neon), ChromaDB, Drizzle ORM, SQL"
          : "技術スキル:\n  [インフラ/DevOps] AWS, GCP (Cloud Run, Cloud Build), Docker, CI/CD, Git\n  [バックエンド]      Python (FastAPI), Node.js, REST APIs, RAG (LangChain), ベクターDB\n  [フロントエンド]    TypeScript, Next.js (React), TailwindCSS, CSS Modules, HTML/CSS\n  [データベース]      PostgreSQL (Neon), ChromaDB, Drizzle ORM, SQL";
        break;

      case "contact":
        output = language === "en"
          ? "Contact Credentials:\n  Email:     sumit.skv30@gmail.com\n  GitHub:    github.com/SKV-io-495\n  LinkedIn:  linkedin.com/in/sumitverma-495t0f"
          : "連絡先:\n  Eメール:   sumit.skv30@gmail.com\n  GitHub:    github.com/SKV-io-495\n  LinkedIn:  linkedin.com/in/sumitverma-495t0f";
        break;

      case "neofetch":
        output = `   _  _     _               _               _
  (_)| |   | |             (_)             | |
   _ | |_  | |__     _   _  _   _ __     __| |
  | || __| | '_ \\   | | | || | | '_ \\   / _\` |
  | || |_  | | | |  | |_| || | | | | | | (_| |
  |_| \\__| |_| |_|   \\__,_||_| |_| |_|  \\__,_|
  
  guest@skv-io.vercel.app
  -----------------------
  OS: PortfolioOS v2026.06
  Host: ABV-IIITM Gwalior Dev Env
  Uptime: 100% (Serverless)
  Shell: React-Console-Bash
  Language: TypeScript / React 18
  Target: SDE Japan / Global SDE
  Status: Available for Recruitment`;
        break;

      default:
        output = language === "en"
          ? `Command not found: '${trimmed}'. Type 'help' for options.`
          : `コマンドが見つかりません: '${trimmed}'。 'help' を入力して詳細を確認してください。`;
        isError = true;
    }

    setHistory([...newHistory, { type: isError ? "error" : "output", text: output }]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(input);
    }
  };

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <div className={styles.terminal} onClick={focusInput}>
      <div className={styles.header}>
        <div className={styles.buttons}>
          <span className={`${styles.dot} ${styles.red}`}></span>
          <span className={`${styles.dot} ${styles.yellow}`}></span>
          <span className={`${styles.dot} ${styles.green}`}></span>
        </div>
        <div className={styles.title}>developer@skv-io: ~</div>
      </div>
      <div className={styles.body}>
        {history.map((line, idx) => (
          <div
            key={idx}
            className={`${styles.line} ${
              line.type === "input"
                ? styles.lineInput
                : line.type === "error"
                ? styles.lineError
                : styles.lineOutput
            }`}
          >
            {line.text}
          </div>
        ))}
        {booting && <div className={styles.cursor}>█</div>}
        {!booting && (
          <div className={styles.inputArea}>
            <span className={styles.prompt}>guest@skv-io:~$</span>
            <input
              ref={inputRef}
              type="text"
              className={styles.inputField}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
            />
          </div>
        )}
        <div ref={terminalEndRef} />
      </div>
    </div>
  );
}
