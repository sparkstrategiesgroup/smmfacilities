import { supabase } from "./supabase";
import type { Database } from "./database.types";
import type { Asset } from "./assets-data";

type AssetRow = Database["public"]["Tables"]["assets"]["Row"];
type AssetInsert = Database["public"]["Tables"]["assets"]["Insert"];
type AssetUpdate = Database["public"]["Tables"]["assets"]["Update"];

/** Map a database row (snake_case) to the app's Asset shape (camelCase). */
function rowToAsset(r: AssetRow): Asset {
  return {
    id: r.id,
    name: r.name,
    description: r.description,
    category: r.category as Asset["category"],
    vertical: r.vertical as Asset["vertical"],
    size: r.size,
    dimensions: r.dimensions ?? undefined,
    format: (r.format ?? []) as Asset["format"],
    whereToUse: r.where_to_use,
    dropboxLink: r.dropbox_link,
    tags: r.tags ?? [],
    lastUpdated: r.last_updated,
    status: r.status as Asset["status"],
    assignedTo: r.assigned_to as Asset["assignedTo"],
    totalHours: Number(r.total_hours),
    approval: r.approval as Asset["approval"],
    clientNotes: r.client_notes,
  };
}

/** Map the app's Asset to an insert row. `position` defaults to the end. */
function assetToInsert(a: Asset, position: number): AssetInsert {
  return {
    id: a.id,
    position,
    name: a.name,
    description: a.description,
    category: a.category,
    vertical: a.vertical,
    size: a.size,
    dimensions: a.dimensions ?? null,
    format: a.format,
    where_to_use: a.whereToUse,
    dropbox_link: a.dropboxLink,
    tags: a.tags,
    last_updated: a.lastUpdated,
    status: a.status,
    assigned_to: a.assignedTo,
    total_hours: a.totalHours,
    approval: a.approval,
    client_notes: a.clientNotes,
  };
}

export async function fetchAssets(): Promise<Asset[]> {
  const { data, error } = await supabase
    .from("assets")
    .select("*")
    .order("position", { ascending: true });
  if (error) throw error;
  return (data ?? []).map(rowToAsset);
}

/** Insert a new asset. New rows sort to the top (negative position). */
export async function insertAsset(asset: Asset): Promise<Asset> {
  const { data, error } = await supabase
    .from("assets")
    .insert(assetToInsert(asset, -Date.now()))
    .select()
    .single();
  if (error) throw error;
  return rowToAsset(data);
}

export async function deleteAsset(id: string): Promise<void> {
  // `.select()` makes the delete return the removed rows, so we can detect a
  // silent no-op (0 rows) — e.g. the id doesn't exist or RLS blocked it. Without
  // this, Supabase reports no error and the UI would falsely look like it worked.
  const { data, error } = await supabase
    .from("assets")
    .delete()
    .eq("id", id)
    .select("id");
  if (error) throw error;
  if (!data || data.length === 0) {
    throw new Error(`deleteAsset: no row deleted for id "${id}" (not found or blocked by RLS)`);
  }
}

/** Persist an edit to the mutable fields used by the UI. */
export async function updateAsset(id: string, patch: Partial<Asset>): Promise<void> {
  const row: AssetUpdate = {};
  if (patch.assignedTo !== undefined) row.assigned_to = patch.assignedTo;
  if (patch.totalHours !== undefined) row.total_hours = patch.totalHours;
  if (patch.status !== undefined) row.status = patch.status;
  if (patch.approval !== undefined) row.approval = patch.approval;
  if (patch.clientNotes !== undefined) row.client_notes = patch.clientNotes;
  if (Object.keys(row).length === 0) return;

  const { error } = await supabase.from("assets").update(row).eq("id", id);
  if (error) throw error;
}
