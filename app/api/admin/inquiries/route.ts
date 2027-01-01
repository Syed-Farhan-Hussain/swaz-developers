import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  deleteInquiry,
  getInquiries,
  updateInquiryStatus,
  type InquiryStatus,
} from "@/lib/db";

const VALID_STATUSES: InquiryStatus[] = ["new", "contacted", "archived"];

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const inquiries = await getInquiries();
  return NextResponse.json({ inquiries });
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as { id?: number; status?: InquiryStatus };
  const id = Number(body.id);
  const status = body.status;

  if (!Number.isInteger(id) || !status || !VALID_STATUSES.includes(status)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  await updateInquiryStatus(id, status);
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as { id?: number };
  const id = Number(body.id);
  if (!Number.isInteger(id)) {
    return NextResponse.json({ error: "Invalid inquiry id." }, { status: 400 });
  }

  await deleteInquiry(id);
  return NextResponse.json({ ok: true });
}
