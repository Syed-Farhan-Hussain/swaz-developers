import { neon } from "@neondatabase/serverless";
import {
  projects as fallbackProjects,
  type Project,
  type ProjectCategory,
} from "./projects";

export type InquiryStatus = "new" | "contacted" | "archived";

export type InquiryRecord = {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  plot_size: string | null;
  service: string;
  location: string;
  message: string | null;
  status: InquiryStatus;
  created_at: string;
};

export type ProjectRecord = Project & {
  id: number;
  sortOrder: number;
  createdAt: string;
};

function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not configured.");
  }
  return neon(url);
}

type RawProjectRow = {
  id: number;
  slug: string;
  title: string;
  category: ProjectCategory;
  tag: string;
  cover: string;
  cover_alt: string;
  summary: string;
  image_class: string | null;
  featured: boolean;
  sort_order: number;
  created_at: string | Date;
};

function mapProjectRow(row: RawProjectRow): ProjectRecord {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    tag: row.tag,
    cover: row.cover,
    coverAlt: row.cover_alt,
    summary: row.summary,
    imageClass: row.image_class ?? undefined,
    featured: row.featured,
    sortOrder: row.sort_order,
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : String(row.created_at),
  };
}

export async function getProjects(): Promise<Project[]> {
  if (!process.env.DATABASE_URL) {
    return fallbackProjects;
  }
  try {
    const sql = getSql();
    const rows = (await sql`
      SELECT id, slug, title, category, tag, cover, cover_alt, summary, image_class, featured, sort_order, created_at
      FROM projects
      ORDER BY sort_order ASC, created_at DESC
    `) as RawProjectRow[];

    if (rows.length === 0) {
      return fallbackProjects;
    }
    return rows.map(mapProjectRow);
  } catch (error) {
    console.error("Failed to fetch projects from Neon:", error);
    return fallbackProjects;
  }
}

export async function getAdminProjects(): Promise<ProjectRecord[]> {
  const sql = getSql();
  const rows = (await sql`
    SELECT id, slug, title, category, tag, cover, cover_alt, summary, image_class, featured, sort_order, created_at
    FROM projects
    ORDER BY sort_order ASC, created_at DESC
  `) as RawProjectRow[];

  return rows.map(mapProjectRow);
}

export async function createProject(input: {
  slug: string;
  title: string;
  category: ProjectCategory;
  tag: string;
  cover: string;
  coverAlt: string;
  summary: string;
  imageClass?: string | null;
  featured?: boolean;
  sortOrder?: number;
}): Promise<ProjectRecord> {
  const sql = getSql();
  const rows = (await sql`
    INSERT INTO projects (slug, title, category, tag, cover, cover_alt, summary, image_class, featured, sort_order)
    VALUES (
      ${input.slug},
      ${input.title},
      ${input.category},
      ${input.tag},
      ${input.cover},
      ${input.coverAlt},
      ${input.summary},
      ${input.imageClass ?? null},
      ${input.featured ?? true},
      ${input.sortOrder ?? 0}
    )
    RETURNING id, slug, title, category, tag, cover, cover_alt, summary, image_class, featured, sort_order, created_at
  `) as RawProjectRow[];

  return mapProjectRow(rows[0]);
}

export async function updateProject(
  id: number,
  input: {
    title: string;
    category: ProjectCategory;
    tag: string;
    cover: string;
    coverAlt: string;
    summary: string;
    imageClass?: string | null;
    featured: boolean;
    sortOrder: number;
  },
): Promise<ProjectRecord | null> {
  const sql = getSql();
  const rows = (await sql`
    UPDATE projects
    SET
      title = ${input.title},
      category = ${input.category},
      tag = ${input.tag},
      cover = ${input.cover},
      cover_alt = ${input.coverAlt},
      summary = ${input.summary},
      image_class = ${input.imageClass ?? null},
      featured = ${input.featured},
      sort_order = ${input.sortOrder}
    WHERE id = ${id}
    RETURNING id, slug, title, category, tag, cover, cover_alt, summary, image_class, featured, sort_order, created_at
  `) as RawProjectRow[];

  return rows[0] ? mapProjectRow(rows[0]) : null;
}

export async function deleteProject(id: number): Promise<void> {
  const sql = getSql();
  await sql`DELETE FROM projects WHERE id = ${id}`;
}

export async function createInquiry(input: {
  name: string;
  phone: string;
  email?: string | null;
  plotSize?: string | null;
  service: string;
  location: string;
  message?: string | null;
}): Promise<InquiryRecord> {
  const sql = getSql();
  const rows = (await sql`
    INSERT INTO inquiries (name, phone, email, plot_size, service, location, message)
    VALUES (
      ${input.name},
      ${input.phone},
      ${input.email || null},
      ${input.plotSize || null},
      ${input.service},
      ${input.location},
      ${input.message || null}
    )
    RETURNING id, name, phone, email, plot_size, service, location, message, status, created_at
  `) as InquiryRecord[];

  const row = rows[0];
  return {
    ...row,
    created_at:
      (row.created_at as unknown) instanceof Date
        ? (row.created_at as unknown as Date).toISOString()
        : String(row.created_at),
  };
}

export async function getInquiries(): Promise<InquiryRecord[]> {
  const sql = getSql();
  const rows = (await sql`
    SELECT id, name, phone, email, plot_size, service, location, message, status, created_at
    FROM inquiries
    ORDER BY created_at DESC
  `) as InquiryRecord[];

  return rows.map((row) => ({
    ...row,
    created_at:
      (row.created_at as unknown) instanceof Date
        ? (row.created_at as unknown as Date).toISOString()
        : String(row.created_at),
  }));
}

export async function updateInquiryStatus(
  id: number,
  status: InquiryStatus,
): Promise<void> {
  const sql = getSql();
  await sql`UPDATE inquiries SET status = ${status} WHERE id = ${id}`;
}

export async function deleteInquiry(id: number): Promise<void> {
  const sql = getSql();
  await sql`DELETE FROM inquiries WHERE id = ${id}`;
}
