import { useEffect, useState } from "react";
import { PRIORITY_CONFIG, STATUS_CONFIG, type WebsitePage, type CopyElement, type CopyApproval } from "@/lib/website-data";
import { fetchWebsitePages, updateCopyElement } from "@/lib/website-api";
import { Globe, ChevronRight, AlertTriangle, FileText, ArrowRight, ExternalLink, ThumbsUp, ThumbsDown, MessageSquare, Clock } from "lucide-react";

function PriorityBadge({ priority }: { priority: string }) {
  const config = PRIORITY_CONFIG[priority as keyof typeof PRIORITY_CONFIG];
  if (!config) return null;
  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded ${config.color} ${config.bgColor}`}>
      {config.label}
    </span>
  );
}

function StatusBadge({ status }: { status: string }) {
  const config = STATUS_CONFIG[status as keyof typeof STATUS_CONFIG];
  if (!config) return null;
  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded ${config.color} ${config.bgColor}`}>
      {config.label}
    </span>
  );
}

function ApprovalBadge({ approval }: { approval?: CopyApproval }) {
  if (!approval || approval === "pending") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded text-yellow-400 bg-yellow-400/10">
        <Clock className="w-3 h-3" />
        Pending
      </span>
    );
  }
  if (approval === "approved") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded text-green-400 bg-green-400/10">
        <ThumbsUp className="w-3 h-3" />
        Approved
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded text-red bg-red/10">
      <ThumbsDown className="w-3 h-3" />
      Changes Requested
    </span>
  );
}

function CopyComparisonCard({ element, onApprove, onDeny, onUpdateNotes }: {
  element: CopyElement;
  onApprove: (id: string) => void;
  onDeny: (id: string) => void;
  onUpdateNotes: (id: string, notes: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [showNotesInput, setShowNotesInput] = useState(false);
  const [notesInput, setNotesInput] = useState(element.clientNotes || "");
  const isLongCopy = element.currentCopy.length > 100;

  return (
    <div className="border border-white/5 rounded-lg bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4 text-left"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-foreground">{element.section}</span>
              <span className="text-xs text-muted-foreground px-1.5 py-0.5 rounded bg-white/5 font-mono">
                {element.elementType}
              </span>
            </div>
            {element.issues && (
              <div className="flex items-center gap-1.5 text-xs text-yellow-400">
                <AlertTriangle className="w-3 h-3 shrink-0" />
                <span className="truncate">{element.issues}</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0 ml-3">
          <ApprovalBadge approval={element.approval} />
          <PriorityBadge priority={element.priority} />
          <StatusBadge status={element.status} />
          <ChevronRight className={`w-4 h-4 text-muted-foreground transition-transform ${expanded ? "rotate-90" : ""}`} />
        </div>
      </button>

      {/* Expanded Content — Before/After + Approval */}
      {(expanded || !isLongCopy) && (
        <div className="px-4 pb-4 pt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {/* Before */}
            <div className="rounded-lg border border-red/20 bg-red/5 p-3">
              <div className="flex items-center gap-1.5 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-red">Before</span>
                <span className="text-xs text-muted-foreground">({element.wordCount} words)</span>
              </div>
              <p className="text-sm text-foreground/80 whitespace-pre-wrap leading-relaxed">
                {element.currentCopy}
              </p>
            </div>

            {/* After */}
            <div className={`rounded-lg border p-3 ${element.rewrittenCopy ? "border-green-400/20 bg-green-400/5" : "border-white/10 bg-white/[0.02]"}`}>
              <div className="flex items-center gap-1.5 mb-2">
                <span className={`text-xs font-semibold uppercase tracking-wider ${element.rewrittenCopy ? "text-green-400" : "text-muted-foreground"}`}>
                  After
                </span>
              </div>
              {element.rewrittenCopy ? (
                <p className="text-sm text-foreground/80 whitespace-pre-wrap leading-relaxed">
                  {element.rewrittenCopy}
                </p>
              ) : (
                <div className="flex items-center gap-2 text-sm text-muted-foreground italic">
                  <FileText className="w-4 h-4" />
                  <span>Rewritten copy pending...</span>
                </div>
              )}
            </div>
          </div>

          {/* Client Notes Display */}
          {element.clientNotes && (
            <div className="mt-3 p-3 bg-white/[0.03] rounded-lg border border-white/5">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">
                <MessageSquare className="w-3 h-3" />
                Client Notes
              </div>
              <p className="text-sm text-foreground/70">{element.clientNotes}</p>
            </div>
          )}

          {/* Approval Actions */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              onClick={(e) => { e.stopPropagation(); onApprove(element.id); }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                element.approval === "approved"
                  ? "bg-green-400/20 text-green-400 border border-green-400/40"
                  : "bg-white/5 text-muted-foreground hover:bg-green-400/10 hover:text-green-400 border border-white/10 hover:border-green-400/30"
              }`}
            >
              <ThumbsUp className="w-3 h-3" />
              Approve
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onDeny(element.id); }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                element.approval === "denied"
                  ? "bg-red/20 text-red border border-red/40"
                  : "bg-white/5 text-muted-foreground hover:bg-red/10 hover:text-red border border-white/10 hover:border-red/30"
              }`}
            >
              <ThumbsDown className="w-3 h-3" />
              Request Changes
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setShowNotesInput(!showNotesInput); }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-white/5 text-muted-foreground hover:text-foreground border border-white/10 transition-colors"
            >
              <MessageSquare className="w-3 h-3" />
              {element.clientNotes ? "Edit Notes" : "Add Notes"}
            </button>
          </div>

          {/* Notes Input */}
          {showNotesInput && (
            <div className="mt-3 space-y-2">
              <textarea
                value={notesInput}
                onChange={(e) => setNotesInput(e.target.value)}
                placeholder="Add feedback or revision notes..."
                rows={2}
                className="w-full px-3 py-2 text-sm bg-white/5 border border-white/10 rounded-md focus:outline-none focus:ring-2 focus:ring-red text-foreground placeholder:text-muted-foreground resize-none"
                onClick={(e) => e.stopPropagation()}
              />
              <div className="flex gap-2">
                <button
                  onClick={(e) => { e.stopPropagation(); onUpdateNotes(element.id, notesInput); setShowNotesInput(false); }}
                  className="px-3 py-1.5 text-xs font-semibold bg-red/20 text-red border border-red/30 rounded-md hover:bg-red/30 transition-colors"
                >
                  Save Notes
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); setShowNotesInput(false); }}
                  className="px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground border border-white/10 rounded-md transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function PageSidebar({ pages, selectedId, onSelect }: { pages: WebsitePage[]; selectedId: string; onSelect: (id: string) => void }) {
  return (
    <div className="w-full lg:w-72 shrink-0 border-r border-white/5 overflow-y-auto">
      <div className="p-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 px-2">
          Site Pages
        </h3>
        <div className="space-y-1">
          {pages.map((page) => (
            <button
              key={page.id}
              onClick={() => onSelect(page.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-colors ${
                selectedId === page.id
                  ? "bg-red/10 text-foreground border border-red/20"
                  : "hover:bg-white/5 text-muted-foreground"
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Globe className="w-4 h-4 shrink-0" />
                <span className="text-sm font-medium truncate">{page.pageName}</span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {page.stats.critical > 0 && (
                  <span className="w-5 h-5 flex items-center justify-center text-[10px] font-bold rounded-full bg-red/20 text-red">
                    {page.stats.critical}
                  </span>
                )}
                {page.stats.high > 0 && (
                  <span className="w-5 h-5 flex items-center justify-center text-[10px] font-bold rounded-full bg-yellow-400/20 text-yellow-400">
                    {page.stats.high}
                  </span>
                )}
                <span className="text-xs text-muted-foreground">{page.stats.total}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function WebsiteTab() {
  const [pages, setPages] = useState<WebsitePage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPageId, setSelectedPageId] = useState<string>("");

  // Load pages + copy elements from Supabase on mount.
  useEffect(() => {
    let active = true;
    fetchWebsitePages()
      .then((data) => {
        if (!active) return;
        setPages(data);
        setSelectedPageId((cur) => cur || data[0]?.id || "");
      })
      .catch((err) => console.error("Failed to load website pages", err))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  // Re-fetch from the database if an optimistic write fails.
  const reloadPages = () => {
    fetchWebsitePages().then(setPages).catch((err) => console.error("Failed to reload website pages", err));
  };

  const selectedPage = pages.find((p) => p.id === selectedPageId) || pages[0];

  // Summary stats
  const totalElements = pages.reduce((sum, p) => sum + p.stats.total, 0);
  const totalCritical = pages.reduce((sum, p) => sum + p.stats.critical, 0);
  const totalHigh = pages.reduce((sum, p) => sum + p.stats.high, 0);
  const totalRewritten = pages.reduce(
    (sum, p) => sum + p.elements.filter((e) => e.rewrittenCopy).length,
    0
  );
  const totalApproved = pages.reduce(
    (sum, p) => sum + p.elements.filter((e) => e.approval === "approved").length,
    0
  );

  const setElementLocally = (elementId: string, patch: Partial<CopyElement>) => {
    setPages((prev) =>
      prev.map((page) => ({
        ...page,
        elements: page.elements.map((el) =>
          el.id === elementId ? { ...el, ...patch } : el
        ),
      }))
    );
  };

  const handleApprove = (elementId: string) => {
    setElementLocally(elementId, { approval: "approved" as CopyApproval });
    updateCopyElement(elementId, { approval: "approved" }).catch((err) => { console.error("Failed to approve copy", err); reloadPages(); });
  };

  const handleDeny = (elementId: string) => {
    setElementLocally(elementId, { approval: "denied" as CopyApproval });
    updateCopyElement(elementId, { approval: "denied" }).catch((err) => { console.error("Failed to deny copy", err); reloadPages(); });
  };

  const handleUpdateNotes = (elementId: string, notes: string) => {
    setElementLocally(elementId, { clientNotes: notes });
    updateCopyElement(elementId, { clientNotes: notes }).catch((err) => { console.error("Failed to update notes", err); reloadPages(); });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full text-sm text-muted-foreground">
        Loading website copy…
      </div>
    );
  }
  if (!selectedPage) {
    return (
      <div className="flex items-center justify-center h-full text-sm text-muted-foreground">
        No website pages yet.
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Summary Bar */}
      <div className="border-b border-white/5 bg-white/[0.02] px-6 py-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground" style={{ fontFamily: "'Teko', sans-serif", fontSize: "1.5rem" }}>
              Website Copy Audit
            </h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              Before & after copy comparison for the SMM Facilities rebrand
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-lg font-bold text-foreground">{totalElements}</div>
              <div className="text-xs text-muted-foreground">Total</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-red">{totalCritical}</div>
              <div className="text-xs text-muted-foreground">Critical</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-yellow-400">{totalHigh}</div>
              <div className="text-xs text-muted-foreground">High</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-green-400">{totalRewritten}</div>
              <div className="text-xs text-muted-foreground">Rewritten</div>
            </div>
            <div className="text-center border-l border-white/10 pl-4">
              <div className="text-lg font-bold text-green-400">{totalApproved}</div>
              <div className="text-xs text-muted-foreground">Approved</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden flex-col lg:flex-row">
        {/* Page Sidebar */}
        <PageSidebar pages={pages} selectedId={selectedPageId} onSelect={setSelectedPageId} />

        {/* Page Detail */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Page Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-bold text-foreground" style={{ fontFamily: "'Teko', sans-serif" }}>
                {selectedPage.pageName}
              </h3>
              {selectedPage.url !== "All pages" && (
                <a
                  href={selectedPage.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-red hover:text-red/80 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  View Live Page
                </a>
              )}
            </div>
            <p className="text-sm text-muted-foreground mb-3">{selectedPage.description}</p>
            <div className="flex items-center gap-3 text-xs">
              <span className="text-muted-foreground">
                {selectedPage.stats.total} elements
              </span>
              <ArrowRight className="w-3 h-3 text-muted-foreground" />
              {selectedPage.stats.critical > 0 && (
                <span className="text-red">{selectedPage.stats.critical} critical</span>
              )}
              {selectedPage.stats.high > 0 && (
                <span className="text-yellow-400">{selectedPage.stats.high} high</span>
              )}
              {selectedPage.stats.medium > 0 && (
                <span className="text-blue-400">{selectedPage.stats.medium} medium</span>
              )}
              {selectedPage.stats.low > 0 && (
                <span className="text-muted-foreground">{selectedPage.stats.low} low</span>
              )}
            </div>
          </div>

          {/* Copy Elements */}
          <div className="space-y-2">
            {selectedPage.elements.map((element) => (
              <CopyComparisonCard
                key={element.id}
                element={element}
                onApprove={handleApprove}
                onDeny={handleDeny}
                onUpdateNotes={handleUpdateNotes}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
