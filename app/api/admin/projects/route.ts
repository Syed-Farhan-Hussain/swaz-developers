import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  createProject,
  deleteProject,
  getAdminProjects,
  updateProject,
} from "@/lib/db";
import type { ProjectCategory } from "@/lib/projects";

const VALID_CATEGORIES: ProjectCategory[] = [
  "Exterior",
  "Detailing",
  "Architectural Design",
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const projects = await getAdminProjects();
  return NextResponse.json({ projects });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const title = String(body.title ?? "").trim();
    const category = String(body.category ?? "") as ProjectCategory;
    const tag = String(body.tag ?? "").trim();
    const cover = String(body.cover ?? "").trim();
    const coverAlt = String(body.coverAlt ?? "").trim() || title;
    const summary = String(body.summary ?? "").trim();
    const imageClass = String(body.imageClass ?? "").trim() || null;
    const featured = Boolean(body.featured ?? true);
    const sortOrder = Number(body.sortOrder ?? 0) || 0;
    const baseSlug = slugify(String(body.slug ?? "").trim() || title);
    const slug = `${baseSlug || "project"}-${Date.now().toString(36).slice(-4)}`;

    if (!title || !VALID_CATEGORIES.includes(category) || !tag || !cover || !summary) {
      return NextResponse.json(
        { error: "Title, category, tag, cover image, and summary are required." },
        { status: 400 },
      );
    }

    const project = await createProject({
      slug,
      title,
      category,
      tag,
      cover,
      coverAlt,
      summary,
      imageClass,
      featured,
      sortOrder,
    });

    revalidatePath("/");
    revalidatePath("/projects");

    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    console.error("Create project error:", error);
    return NextResponse.json(
      { error: "Could not create project." },
      { status: 500 },
    );
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const id = Number(body.id);
    const title = String(body.title ?? "").trim();
    const category = String(body.category ?? "") as ProjectCategory;
    const tag = String(body.tag ?? "").trim();
    const cover = String(body.cover ?? "").trim();
    const coverAlt = String(body.coverAlt ?? "").trim() || title;
    const summary = String(body.summary ?? "").trim();
    const imageClass = String(body.imageClass ?? "").trim() || null;
    const featured = Boolean(body.featured);
    const sortOrder = Number(body.sortOrder ?? 0) || 0;

    if (
      !Number.isInteger(id) ||
      !title ||
      !VALID_CATEGORIES.includes(category) ||
      !tag ||
      !cover ||
      !summary
    ) {
      return NextResponse.json({ error: "Invalid project payload." }, { status: 400 });
    }

    const project = await updateProject(id, {
      title,
      category,
      tag,
      cover,
      coverAlt,
      summary,
      imageClass,
      featured,
      sortOrder,
    });

    if (!project) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    revalidatePath("/");
    revalidatePath("/projects");

    return NextResponse.json({ project });
  } catch (error) {
    console.error("Update project error:", error);
    return NextResponse.json(
      { error: "Could not update project." },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as { id?: number };
  const id = Number(body.id);
  if (!Number.isInteger(id)) {
    return NextResponse.json({ error: "Invalid project id." }, { status: 400 });
  }

  await deleteProject(id);
  revalidatePath("/");
  revalidatePath("/projects");
  return NextResponse.json({ ok: true });
}
