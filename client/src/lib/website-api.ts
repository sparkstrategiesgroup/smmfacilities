import { supabase } from "./supabase";
import type { Database } from "./database.types";
import type { CopyElement, WebsitePage } from "./website-data";

type PageRow = Database["public"]["Tables"]["website_pages"]["Row"];
type ElementRow = Database["public"]["Tables"]["copy_elements"]["Row"];
type ElementUpdate = Database["public"]["Tables"]["copy_elements"]["Update"];

function rowToElement(r: ElementRow): CopyElement {
  return {
    id: r.id,
    section: r.section,
    elementType: r.element_type,
    currentCopy: r.current_copy,
    rewrittenCopy: r.rewritten_copy,
    wordCount: r.word_count,
    issues: r.issues,
    priority: r.priority as CopyElement["priority"],
    status: r.status as CopyElement["status"],
    approval: r.approval as CopyElement["approval"],
    clientNotes: r.client_notes,
  };
}

/** Stats are derived from the elements' priorities (not stored in the DB). */
export function computeStats(elements: CopyElement[]): WebsitePage["stats"] {
  const stats = { total: elements.length, critical: 0, high: 0, medium: 0, low: 0 };
  for (const el of elements) {
    if (el.priority === "Critical") stats.critical++;
    else if (el.priority === "High") stats.high++;
    else if (el.priority === "Medium") stats.medium++;
    else if (el.priority === "Low") stats.low++;
  }
  return stats;
}

/** Fetch all pages with their copy elements, preserving the original order. */
export async function fetchWebsitePages(): Promise<WebsitePage[]> {
  const [pagesRes, elementsRes] = await Promise.all([
    supabase.from("website_pages").select("*").order("position", { ascending: true }),
    supabase.from("copy_elements").select("*").order("position", { ascending: true }),
  ]);
  if (pagesRes.error) throw pagesRes.error;
  if (elementsRes.error) throw elementsRes.error;

  const elementsByPage = new Map<string, CopyElement[]>();
  for (const row of (elementsRes.data ?? []) as ElementRow[]) {
    const list = elementsByPage.get(row.page_id) ?? [];
    list.push(rowToElement(row));
    elementsByPage.set(row.page_id, list);
  }

  return ((pagesRes.data ?? []) as PageRow[]).map((p) => {
    const elements = elementsByPage.get(p.id) ?? [];
    return {
      id: p.id,
      pageName: p.page_name,
      url: p.url,
      description: p.description,
      elements,
      stats: computeStats(elements),
    };
  });
}

/** Persist an edit to a copy element (approval and/or client notes). */
export async function updateCopyElement(
  id: string,
  patch: Partial<Pick<CopyElement, "approval" | "clientNotes" | "rewrittenCopy" | "status">>,
): Promise<void> {
  const row: ElementUpdate = {};
  if (patch.approval !== undefined) row.approval = patch.approval;
  if (patch.clientNotes !== undefined) row.client_notes = patch.clientNotes;
  if (patch.rewrittenCopy !== undefined) row.rewritten_copy = patch.rewrittenCopy;
  if (patch.status !== undefined) row.status = patch.status;
  if (Object.keys(row).length === 0) return;

  const { error } = await supabase.from("copy_elements").update(row).eq("id", id);
  if (error) throw error;
}
