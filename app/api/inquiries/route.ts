import { NextResponse } from "next/server";
import { createInquiry } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = String(body.name ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const email = String(body.email ?? "").trim();
    const plotSize = String(body.plot ?? "").trim();
    const service = String(body.service ?? "").trim();
    const location = String(body.location ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!name || !phone || !service || !location) {
      return NextResponse.json(
        { error: "Name, phone, service, and location are required." },
        { status: 400 },
      );
    }

    const inquiry = await createInquiry({
      name,
      phone,
      email: email || null,
      plotSize: plotSize || null,
      service,
      location,
      message: message || null,
    });

    return NextResponse.json({ ok: true, id: inquiry.id }, { status: 201 });
  } catch (error) {
    console.error("Error saving inquiry:", error);
    return NextResponse.json(
      { error: "Could not save inquiry." },
      { status: 500 },
    );
  }
}
