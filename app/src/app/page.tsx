import { prisma } from "@/lib/prisma";
import { getCurrentUserId } from "@/lib/session";
import { format } from "date-fns";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function HomePage() {
  const userId = await getCurrentUserId();
  if (!userId) redirect("/login");

  const deals = await prisma.deal.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const todaysFollowUps = deals.filter((deal) => {
    if (!deal.nextFollowUpAt) return false;
    if (deal.stage === "WON" || deal.stage === "LOST") return false;
    const followUpDate = new Date(deal.nextFollowUpAt as Date);
    followUpDate.setHours(0, 0, 0, 0);
    return followUpDate <= today;
  });

  const formatDate = (date: Date | null | undefined) =>
    date ? format(new Date(date), "MMM d") : "—";

  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: "800px", margin: "0 auto", padding: "2rem 1rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 700, margin: 0 }}>Follow Thru</h1>
        <Link
          href="/deals/new"
          style={{
            padding: "0.5rem 1rem",
            backgroundColor: "#111",
            color: "#fff",
            borderRadius: "6px",
            textDecoration: "none",
            fontSize: "0.9rem",
            fontWeight: 600,
          }}
        >
          Track a thread
        </Link>
      </div>

      {/* Today's Follow-Ups */}
      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "0.75rem" }}>
          Today's follow-ups
          {todaysFollowUps.length > 0 && (
            <span style={{
              marginLeft: "0.5rem",
              backgroundColor: "#ef4444",
              color: "#fff",
              borderRadius: "999px",
              padding: "0.1rem 0.5rem",
              fontSize: "0.75rem",
            }}>
              {todaysFollowUps.length}
            </span>
          )}
        </h2>

        {todaysFollowUps.length === 0 ? (
          <p style={{ color: "#888", fontSize: "0.9rem" }}>Nothing due today. Nice work.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {todaysFollowUps.map((deal) => (
              <li key={deal.id} style={{
                padding: "0.75rem 1rem",
                borderRadius: "6px",
                border: "1px solid #e5e7eb",
                marginBottom: "0.5rem",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}>
                <div>
                  <Link href={`/deals/${deal.id}`} style={{ fontWeight: 600, color: "#111", textDecoration: "none" }}>
                    {deal.title}
                  </Link>
                  <span style={{
                    marginLeft: "0.5rem",
                    fontSize: "0.75rem",
                    padding: "0.1rem 0.4rem",
                    borderRadius: "4px",
                    backgroundColor: "#f3f4f6",
                    color: "#555",
                  }}>
                    {deal.stage}
                  </span>
                </div>
                <span style={{ fontSize: "0.85rem", color: "#888" }}>
                  {formatDate(deal.nextFollowUpAt as Date | null | undefined)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* All Deals */}
      <section>
        <h2 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "0.75rem" }}>All deals</h2>

        {deals.length === 0 ? (
          <p style={{ color: "#888", fontSize: "0.9rem" }}>
            No deals yet.{" "}
            <Link href="/deals/new" style={{ color: "#111", fontWeight: 600 }}>
              Track your first thread.
            </Link>
          </p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #e5e7eb", textAlign: "left" }}>
                  <th style={{ padding: "0.5rem 0.75rem", fontWeight: 600 }}>Title</th>
                  <th style={{ padding: "0.5rem 0.75rem", fontWeight: 600 }}>Contact</th>
                  <th style={{ padding: "0.5rem 0.75rem", fontWeight: 600 }}>Stage</th>
                  <th style={{ padding: "0.5rem 0.75rem", fontWeight: 600 }}>Last Contact</th>
                  <th style={{ padding: "0.5rem 0.75rem", fontWeight: 600 }}>Next Follow-Up</th>
                </tr>
              </thead>
              <tbody>
                {deals.map((deal) => (
                  <tr key={deal.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                    <td style={{ padding: "0.6rem 0.75rem" }}>
                      <Link href={`/deals/${deal.id}`} style={{ color: "#111", fontWeight: 500, textDecoration: "none" }}>
                        {deal.title}
                      </Link>
                    </td>
                    <td style={{ padding: "0.6rem 0.75rem", color: "#555" }}>{deal.contactEmail}</td>
                    <td style={{ padding: "0.6rem 0.75rem" }}>
                      <span style={{
                        fontSize: "0.75rem",
                        padding: "0.15rem 0.5rem",
                        borderRadius: "4px",
                        backgroundColor: "#f3f4f6",
                        color: "#444",
                      }}>
                        {deal.stage}
                      </span>
                    </td>
                    <td style={{ padding: "0.6rem 0.75rem", color: "#555" }}>{formatDate(deal.lastContactAt as Date | null | undefined)}</td>
                    <td style={{ padding: "0.6rem 0.75rem", color: "#555" }}>{formatDate(deal.nextFollowUpAt as Date | null | undefined)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

