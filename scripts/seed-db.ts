/**
 * Seeds a Supabase database with the app's initial data (22 assets, 8 website
 * pages, 118 copy elements) taken straight from the static source files.
 *
 * Idempotent (upsert on id), so it is safe to re-run. `position` preserves the
 * original display order.
 *
 * Usage:
 *   SUPABASE_URL=... SUPABASE_KEY=... pnpm seed
 *
 * SUPABASE_KEY can be the publishable/anon key (the open RLS policies allow it)
 * or a service-role key.
 */
import { createClient } from "@supabase/supabase-js";
import { defaultAssets } from "../client/src/lib/assets-data";
import { websitePages } from "../client/src/lib/website-data";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_KEY;
if (!url || !key) {
  console.error("Set SUPABASE_URL and SUPABASE_KEY environment variables.");
  process.exit(1);
}

const supabase = createClient(url, key);

async function main() {
  const assetRows = defaultAssets.map((a, i) => ({
    id: a.id,
    position: i,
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
  }));
  const { error: assetsError } = await supabase.from("assets").upsert(assetRows);
  if (assetsError) throw assetsError;
  console.log(`Seeded ${assetRows.length} assets`);

  const pageRows = websitePages.map((p, i) => ({
    id: p.id,
    position: i,
    page_name: p.pageName,
    url: p.url,
    description: p.description,
  }));
  const { error: pagesError } = await supabase.from("website_pages").upsert(pageRows);
  if (pagesError) throw pagesError;

  const elementRows = websitePages.flatMap((p) =>
    p.elements.map((e, i) => ({
      id: e.id,
      page_id: p.id,
      position: i,
      section: e.section,
      element_type: e.elementType,
      current_copy: e.currentCopy,
      rewritten_copy: e.rewrittenCopy,
      word_count: e.wordCount,
      issues: e.issues,
      priority: e.priority,
      status: e.status,
      approval: e.approval ?? "pending",
      client_notes: e.clientNotes ?? "",
    })),
  );
  const { error: elementsError } = await supabase.from("copy_elements").upsert(elementRows);
  if (elementsError) throw elementsError;
  console.log(`Seeded ${pageRows.length} pages, ${elementRows.length} copy elements`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
