import { prisma } from "@/lib/prisma";
import { getCurrentUserId } from "@/lib/session";

export async function POST(req: Request) {
  const userId = await getCurrentUserId();
  if (!userId) {
    return Response.json({ error: "Not authenticated" }, { status: 401 });
  }

  let body: {
    title?: string;
    contactEmail?: string;
    stage?: string;
    amount?: number;
    nextFollowUpAt?: string;
    threadId?: string;
    notes?: string;
  };

  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { title, contactEmail, stage, amount, nextFollowUpAt, threadId, notes } = body;

  if (!title) {
    return Response.json({ error: "Title is required" }, { status: 400 });
  }
  if (!contactEmail) {
    return Response.json({ error: "Contact email is required" }, { status: 400 });
  }
  if (!contactEmail.includes("@")) {
    return Response.json({ error: "Invalid contact email address" }, { status: 400 });
  }
  if (!stage) {
    return Response.json({ error: "Stage is required" }, { status: 400 });
  }

  const validStages = ["NEW", "TALKING", "PROPOSAL_SENT", "VERBAL_YES", "WON", "LOST"];
  if (!validStages.includes(stage)) {
    return Response.json({ error: "Invalid stage value" }, { status: 400 });
  }

  let parsedFollowUpAt: Date | null = null;
  if (nextFollowUpAt) {
    parsedFollowUpAt = new Date(nextFollowUpAt);
    if (isNaN(parsedFollowUpAt.getTime())) {
      return Response.json({ error: "Invalid nextFollowUpAt date" }, { status: 400 });
    }
  }

  try {
    const created = await prisma.deal.create({
      data: {
        title,
        contactEmail,
        stage: stage as "NEW" | "TALKING" | "PROPOSAL_SENT" | "VERBAL_YES" | "WON" | "LOST",
        amount: amount ?? null,
        nextFollowUpAt: parsedFollowUpAt,
        threadId: threadId ?? null,
        notes: notes ?? null,
        lastContactAt: null,
        userId,
      },
    });

    return Response.json({ success: true, dealId: created.id }, { status: 201 });
  } catch (err) {
    console.error(err);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

