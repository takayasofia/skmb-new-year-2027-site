 "use client";

import { useState } from "react";

type Result = { fortune: string };

export default function Home() {
  const [name, setName] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [opened, setOpened] = useState(false);

  async function reveal() {
    setError("");
    setResult(null);
    if (!name.trim()) {
      setError("Введите фамилию, имя и отчество.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("/api/fortune", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Не удалось получить предсказание.");
      setResult({ fortune: data.fortune });
      setOpened(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Что-то пошло не так. Попробуйте ещё раз.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page-shell">
      <div className="snow snow-one">✦</div><div className="snow snow-two">❄</div>
      <section className="card">
        <div className="eyebrow">СКМБ · НОВОГОДНЕЕ ПОЗДРАВЛЕНИЕ</div>
        <h1>Пусть 2027<br/><em>удивит!</em></h1>
        <p className="intro">Введите своё имя, чтобы получить личное новогоднее предсказание.</p>
        <label htmlFor="employee">Ваши фамилия, имя и отчество</label>
        <input
          id="employee"
          value={name}
          onChange={(event) => { setName(event.target.value); setError(""); }}
          onKeyDown={(event) => { if (event.key === "Enter" && !loading) reveal(); }}
          placeholder="Например, Иванов Иван Иванович"
          autoComplete="name"
        />
        <button className={`cookie-button ${opened ? "opened" : ""}`} onClick={reveal} disabled={loading}>
          <span className="cookie" aria-hidden="true">{opened ? "✨" : "🥠"}</span>
          <span>{loading ? "Ищем ваше предсказание…" : opened ? "Открыть ещё раз" : "Открыть печенье"}</span>
        </button>
        {error && <p className="error" role="alert">{error}</p>}
        {result && (
          <div className="fortune" aria-live="polite">
            <div className="fortune-kicker">ВАШЕ ПРЕДСКАЗАНИЕ НА 2027 ГОД</div>
            <p>{result.fortune}</p>
            <div className="gold-line">✦ ✦ ✦</div>
          </div>
        )}
        <footer>Пусть новый год принесёт хорошие новости и большие возможности.</footer>
      </section>
      <div className="bottom-note">С НОВЫМ 2027 ГОДОМ!</div>
    </main>
  );
}
