"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewDealPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [stage, setStage] = useState("NEW");
  const [amount, setAmount] = useState("");
  const [nextFollowUpAt, setNextFollowUpAt] = useState("");
  const [threadId, setThreadId] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const body: Record<string, unknown> = {
      title,
      contactEmail,
      stage,
    };

    if (amount) body.amount = parseFloat(amount);
    if (nextFollowUpAt) body.nextFollowUpAt = new Date(nextFollowUpAt).toISOString();
    if (threadId) body.threadId = threadId;
    if (notes) body.notes = notes;

    try {
      const res = await fetch("/api/deals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        router.push("/");
      } else {
        const data = await res.json();
        setError(data.error || "Something went wrong.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "0.6rem 0.75rem",
    borderRadius: "6px",
    border: "1px solid #ddd",
    fontSize: "1rem",
    boxSizing: "border-box",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    marginBottom: "0.4rem",
    fontSize: "0.9rem",
    fontWeight: 500,
  };

  const fieldStyle: React.CSSProperties = {
    marginBottom: "1.1rem",
  };

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#f5f5f5",
      fontFamily: "sans-serif",
      padding: "2rem 1rem",
      display: "flex",
      justifyContent: "center",
    }}>
      <div style={{
        background: "#fff",
        padding: "2rem",
        borderRadius: "8px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
        width: "100%",
        maxWidth: "480px",
        height: "fit-content",
      }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "1.5rem", marginTop: 0 }}>
          Track a thread
        </h1>

        {error && (
          <div style={{
            marginBottom: "1rem",
            padding: "0.75rem",
            borderRadius: "6px",
            backgroundColor: "#fff0f0",
            color: "#cc0000",
            fontSize: "0.9rem",
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={fieldStyle}>
            <label style={labelStyle}>Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              style={inputStyle}
              placeholder="e.g. Logo design for Acme Co."
            />
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Contact email *</label>
            <input
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              required
              style={inputStyle}
              placeholder="client@example.com"
            />
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Stage *</label>
            <select
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              style={inputStyle}
            >
              <option value="NEW">New</option>
              <option value="TALKING">Talking</option>
              <option value="PROPOSAL_SENT">Proposal Sent</option>
              <option value="VERBAL_YES">Verbal Yes</option>
              <option value="WON">Won</option>
              <option value="LOST">Lost</option>
            </select>
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Amount (optional)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              style={inputStyle}
              placeholder="e.g. 1500"
              min="0"
              step="any"
            />
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Next follow-up (optional)</label>
            <input
              type="date"
              value={nextFollowUpAt}
              onChange={(e) => setNextFollowUpAt(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Thread ID or URL (optional)</label>
            <input
              type="text"
              value={threadId}
              onChange={(e) => setThreadId(e.target.value)}
              style={inputStyle}
              placeholder="Paste email thread ID or URL"
            />
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Notes (optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              style={{ ...inputStyle, minHeight: "100px", resize: "vertical" }}
              placeholder="Any context, quotes, or reminders…"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "0.75rem",
              borderRadius: "6px",
              border: "none",
              backgroundColor: loading ? "#999" : "#111",
              color: "#fff",
              fontSize: "1rem",
              fontWeight: 600,
              cursor: loading ? "not-allowed" : "pointer",
              marginTop: "0.25rem",
            }}
          >
            {loading ? "Saving…" : "Save deal"}
          </button>
        </form>

        <p style={{ marginTop: "1.25rem", textAlign: "center", fontSize: "0.9rem", color: "#555" }}>
          <Link href="/" style={{ color: "#111", fontWeight: 600 }}>
            ← Back to pipeline
          </Link>
        </p>
      </div>
    </div>
  );
}

