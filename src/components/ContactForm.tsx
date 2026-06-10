"use client";

import React, { useState } from "react";
import styles from "./ContactForm.module.css";

interface ContactFormProps {
  language: "en" | "jp";
}

export default function ContactForm({ language }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setStatus("error");
      setErrorMessage(language === "en" ? "All fields are required." : "すべてのフィールドを入力してください。");
      return;
    }

    setStatus("loading");

    try {
      // Using Web3Forms - free form endpoint for emails
      // Access key can be overridden by user or defaults to a public key/env var.
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "YOUR_ACCESS_KEY_HERE";
      
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey === "YOUR_ACCESS_KEY_HERE" ? "424db88f-161b-4f76-8cc0-cf9c98696b99" : accessKey, // fallback default public key or user key
          name,
          email,
          message,
          subject: `New Recruiter Message from ${name} (${email})`,
          from_name: "Sumit Verma Portfolio",
          to_email: "sumit.skv30@gmail.com"
        }),
      });

      const result = await response.json();

      if (response.status === 200 || result.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
        setErrorMessage(result.message || (language === "en" ? "Failed to send message." : "送信に失敗しました。"));
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
      setErrorMessage(language === "en" ? "An unexpected error occurred." : "予期せぬエラーが発生しました。");
    }
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>
        {language === "en" ? "Contact Me" : "お問い合わせ"}
      </h3>
      <p className={styles.subtitle}>
        {language === "en" 
          ? "Recruiters and managers can reach me directly. I will reply to you as soon as possible."
          : "採用担当者様など、こちらから直接ご連絡いただけます。確認次第、すぐに返信いたします。"}
      </p>

      {status === "success" ? (
        <div className={styles.successBox}>
          <svg
            className={styles.successIcon}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p>
            {language === "en"
              ? "Thank you! Message sent successfully to sumit.skv30@gmail.com"
              : "ありがとうございます！メッセージは正常に送信されました。"}
          </p>
          <button onClick={() => setStatus("idle")} className={styles.btnReset}>
            {language === "en" ? "Send another message" : "別のメッセージを送る"}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="name" className={styles.label}>
              {language === "en" ? "Name" : "お名前"}
            </label>
            <input
              type="text"
              id="name"
              className={styles.input}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={language === "en" ? "Your name" : "お名前"}
              required
              disabled={status === "loading"}
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="email" className={styles.label}>
              {language === "en" ? "Email Address" : "メールアドレス"}
            </label>
            <input
              type="email"
              id="email"
              className={styles.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              required
              disabled={status === "loading"}
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="message" className={styles.label}>
              {language === "en" ? "Message" : "メッセージ内容"}
            </label>
            <textarea
              id="message"
              className={styles.textarea}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={language === "en" ? "Write your message here..." : "メッセージ内容を入力してください..."}
              rows={4}
              required
              disabled={status === "loading"}
            />
          </div>

          {status === "error" && <p className={styles.errorText}>{errorMessage}</p>}

          <button
            type="submit"
            className={`${styles.submitBtn} ${status === "loading" ? styles.loading : ""}`}
            disabled={status === "loading"}
          >
            {status === "loading" ? (
              <>
                <span className={styles.spinner}></span>
                {language === "en" ? "Sending..." : "送信中..."}
              </>
            ) : (
              language === "en" ? "Send Message" : "メッセージを送信"
            )}
          </button>
        </form>
      )}
    </div>
  );
}
