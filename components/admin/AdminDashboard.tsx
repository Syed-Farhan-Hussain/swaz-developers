"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { InquiryRecord, InquiryStatus, ProjectRecord } from "@/lib/db";
import type { ProjectCategory } from "@/lib/projects";
import { Container } from "@/components/ui/Container";
import { buttonClasses } from "@/components/ui/Button";

type Tab = "inquiries" | "projects";

const CATEGORIES: ProjectCategory[] = [
  "Exterior",
  "Architectural Design",
  "Detailing",
];

const EMPTY_FORM = {
  id: null as number | null,
  title: "",
  category: "Exterior" as ProjectCategory,
  tag: "Residential Construction",
  cover: "",
  coverAlt: "",
  summary: "",
  imageClass: "",
  featured: true,
  sortOrder: 0,
};

export function AdminDashboard({
  initialInquiries,
  initialProjects,
}: {
  initialInquiries: InquiryRecord[];
  initialProjects: ProjectRecord[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("inquiries");
  const [inquiries, setInquiries] = useState<InquiryRecord[]>(initialInquiries);
  const [projects, setProjects] = useState<ProjectRecord[]>(initialProjects);
  const [statusFilter, setStatusFilter] = useState<"all" | InquiryStatus>("all");

  const [form, setForm] = useState(EMPTY_FORM);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function handleStatusChange(id: number, status: InquiryStatus) {
    setInquiries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item)),
    );
    await fetch("/api/admin/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
  }

  async function handleDeleteInquiry(id: number) {
    if (!confirm("Delete this inquiry permanently?")) return;
    setInquiries((prev) => prev.filter((item) => item.id !== id));
    await fetch("/api/admin/inquiries", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
  }

  async function handleImageUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setNotice(null);

    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setNotice(data.error ?? "Upload failed.");
      } else {
        setForm((prev) => ({ ...prev, cover: data.url! }));
        setNotice("Image uploaded to Neon Object Storage.");
      }
    } catch {
      setNotice("Image upload failed.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleSaveProject(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setNotice(null);

    try {
      const isEditing = form.id !== null;
      const res = await fetch("/api/admin/projects", {
        method: isEditing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as {
        project?: ProjectRecord;
        error?: string;
      };
      if (!res.ok || !data.project) {
        setNotice(data.error ?? "Could not save project.");
        return;
      }

      if (isEditing) {
        setProjects((prev) =>
          prev.map((p) => (p.id === data.project!.id ? data.project! : p)),
        );
        setNotice("Project updated.");
      } else {
        setProjects((prev) => [data.project!, ...prev]);
        setNotice("Project added.");
      }
      setForm(EMPTY_FORM);
    } catch {
      setNotice("Could not save project.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteProject(id: number) {
    if (!confirm("Delete this project from the website?")) return;
    setProjects((prev) => prev.filter((p) => p.id !== id));
    await fetch("/api/admin/projects", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
  }

  const filteredInquiries =
    statusFilter === "all"
      ? inquiries
      : inquiries.filter((item) => item.status === statusFilter);

  const newCount = inquiries.filter((i) => i.status === "new").length;

  return (
    <div className="min-h-[85vh] bg-ivory py-16 text-graphite">
      <Container>
        <div className="flex flex-col gap-6 border-b border-navy/15 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-gold">
              SWAZ Developers · Backend
            </p>
            <h1 className="mt-2 font-display text-4xl text-navy">
              Admin Dashboard
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setTab("inquiries")}
              className={`min-h-10 border px-5 py-2 text-xs font-medium uppercase tracking-[0.2em] transition-colors ${
                tab === "inquiries"
                  ? "border-navy bg-navy text-ivory"
                  : "border-navy/20 text-navy hover:border-gold"
              }`}
            >
              Enquiries ({inquiries.length}
              {newCount > 0 ? ` · ${newCount} new` : ""})
            </button>
            <button
              type="button"
              onClick={() => setTab("projects")}
              className={`min-h-10 border px-5 py-2 text-xs font-medium uppercase tracking-[0.2em] transition-colors ${
                tab === "projects"
                  ? "border-navy bg-navy text-ivory"
                  : "border-navy/20 text-navy hover:border-gold"
              }`}
            >
              Projects ({projects.length})
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="min-h-10 border border-navy/20 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-slate hover:border-navy hover:text-navy"
            >
              Sign Out
            </button>
          </div>
        </div>

        {tab === "inquiries" && (
          <div className="mt-10 space-y-6">
            <div className="flex flex-wrap gap-2">
              {(["all", "new", "contacted", "archived"] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`border px-4 py-1.5 text-xs uppercase tracking-[0.18em] ${
                    statusFilter === st
                      ? "border-navy bg-navy text-ivory"
                      : "border-navy/20 text-navy hover:border-gold"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {filteredInquiries.length === 0 ? (
              <div className="border border-navy/15 bg-white/60 p-10 text-center text-sm text-slate">
                No enquiries found in this view.
              </div>
            ) : (
              <div className="grid gap-4">
                {filteredInquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="border border-navy/15 bg-white/80 p-6 shadow-xs"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h2 className="font-display text-2xl text-navy">
                            {inq.name}
                          </h2>
                          <span className="border border-gold/50 bg-navy px-2.5 py-0.5 text-[0.65rem] uppercase tracking-[0.2em] text-gold">
                            {inq.service}
                          </span>
                          <span className="text-xs text-slate">
                            {inq.location}
                            {inq.plot_size ? ` · ${inq.plot_size}` : ""}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-steel">
                          {inq.phone}
                          {inq.email ? ` · ${inq.email}` : ""}
                        </p>
                        {inq.message && (
                          <p className="mt-3 max-w-2xl whitespace-pre-wrap text-sm leading-relaxed text-graphite">
                            {inq.message}
                          </p>
                        )}
                        <p className="mt-3 text-xs text-slate">
                          Received{" "}
                          {new Date(inq.created_at).toLocaleString("en-PK", {
                            dateStyle: "medium",
                            timeStyle: "short",
                          })}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          aria-label={`Status for ${inq.name}`}
                          value={inq.status}
                          onChange={(e) =>
                            handleStatusChange(
                              inq.id,
                              e.target.value as InquiryStatus,
                            )
                          }
                          className="border border-navy/25 bg-ivory px-3 py-2 text-xs uppercase tracking-[0.15em] text-navy"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="archived">Archived</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => handleDeleteInquiry(inq.id)}
                          className="border border-red-300 px-3 py-2 text-xs uppercase tracking-[0.15em] text-red-700 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "projects" && (
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <form
              onSubmit={handleSaveProject}
              className="space-y-5 border border-navy/15 bg-white/80 p-6 lg:col-span-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl text-navy">
                  {form.id ? "Edit Project" : "Add Project"}
                </h2>
                {form.id && (
                  <button
                    type="button"
                    onClick={() => setForm(EMPTY_FORM)}
                    className="text-xs uppercase tracking-[0.18em] text-steel underline"
                  >
                    Cancel edit
                  </button>
                )}
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.18em] text-slate">
                  Title *
                </label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="mt-1.5 w-full border border-navy/25 bg-ivory px-3 py-2.5 text-sm text-navy"
                  placeholder="e.g. Modern Corner Residence"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs uppercase tracking-[0.18em] text-slate">
                    Category *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        category: e.target.value as ProjectCategory,
                      })
                    }
                    className="mt-1.5 w-full border border-navy/25 bg-ivory px-3 py-2.5 text-sm text-navy"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.18em] text-slate">
                    Tag *
                  </label>
                  <input
                    required
                    value={form.tag}
                    onChange={(e) => setForm({ ...form, tag: e.target.value })}
                    className="mt-1.5 w-full border border-navy/25 bg-ivory px-3 py-2.5 text-sm text-navy"
                    placeholder="Residential Construction"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.18em] text-slate">
                  Cover Image (Upload to Neon Object Storage) *
                </label>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  onChange={handleImageUpload}
                  disabled={uploading}
                  className="mt-1.5 block w-full text-xs text-slate file:mr-3 file:border-0 file:bg-navy file:px-3 file:py-2 file:text-xs file:uppercase file:tracking-[0.15em] file:text-ivory"
                />
                <input
                  required
                  value={form.cover}
                  onChange={(e) => setForm({ ...form, cover: e.target.value })}
                  className="mt-2 w-full border border-navy/25 bg-ivory px-3 py-2 text-xs text-navy"
                  placeholder="Uploaded URL or /images/projects/..."
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.18em] text-slate">
                  Image Alt Description
                </label>
                <input
                  value={form.coverAlt}
                  onChange={(e) =>
                    setForm({ ...form, coverAlt: e.target.value })
                  }
                  className="mt-1.5 w-full border border-navy/25 bg-ivory px-3 py-2.5 text-sm text-navy"
                  placeholder="Describe the photograph for accessibility"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.18em] text-slate">
                  Summary *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.summary}
                  onChange={(e) =>
                    setForm({ ...form, summary: e.target.value })
                  }
                  className="mt-1.5 w-full border border-navy/25 bg-ivory px-3 py-2.5 text-sm text-navy"
                />
              </div>

              <div className="flex items-center justify-between gap-4">
                <label className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-navy">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) =>
                      setForm({ ...form, featured: e.target.checked })
                    }
                  />
                  Featured on Home
                </label>

                <label className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate">
                  Order
                  <input
                    type="number"
                    value={form.sortOrder}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        sortOrder: Number(e.target.value) || 0,
                      })
                    }
                    className="w-16 border border-navy/25 bg-ivory px-2 py-1 text-sm text-navy"
                  />
                </label>
              </div>

              {notice && <p className="text-xs text-steel">{notice}</p>}

              <button
                type="submit"
                disabled={saving || uploading}
                className={buttonClasses("primary", "w-full justify-center")}
              >
                {uploading
                  ? "Uploading image..."
                  : saving
                    ? "Saving..."
                    : form.id
                      ? "Update Project"
                      : "Add Project"}
              </button>
            </form>

            <div className="space-y-4 lg:col-span-7">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-col gap-4 border border-navy/15 bg-white/80 p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.cover}
                      alt={p.coverAlt}
                      className="h-20 w-24 shrink-0 border border-navy/15 object-cover"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-xl text-navy">
                          {p.title}
                        </h3>
                        {p.featured && (
                          <span className="bg-gold/25 px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.18em] text-navy">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="text-xs uppercase tracking-[0.18em] text-slate">
                        {p.category} · {p.tag} · Order {p.sortOrder}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          id: p.id,
                          title: p.title,
                          category: p.category,
                          tag: p.tag,
                          cover: p.cover,
                          coverAlt: p.coverAlt,
                          summary: p.summary,
                          imageClass: p.imageClass ?? "",
                          featured: Boolean(p.featured),
                          sortOrder: p.sortOrder,
                        })
                      }
                      className="border border-navy/25 px-3 py-1.5 text-xs uppercase tracking-[0.15em] text-navy hover:border-gold"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(p.id)}
                      className="border border-red-300 px-3 py-1.5 text-xs uppercase tracking-[0.15em] text-red-700 hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
