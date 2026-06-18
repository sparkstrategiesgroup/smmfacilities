/**
 * SMM Facilities Digital Asset Dictionary — Home Page
 * Design: Command Center / Dark Industrial Dashboard
 * Colors: Deep Blue #0E1E42, Red #AE143C, Iron #282828, Smoke #E3E3E3
 * Now with top-level tabs: Asset Dictionary | Website
 */

import { useState, useMemo, useCallback, useEffect } from "react";
import { CATEGORIES, VERTICALS, createEmptyAsset, type Asset, type AssetCategory, type Vertical, type Assignee, type AssetStatus, type ApprovalStatus } from "@/lib/assets-data";
import { fetchAssets, insertAsset, deleteAsset, updateAsset } from "@/lib/assets-api";
import { AssetDetail } from "@/components/AssetDetail";
import { AssetListItem } from "@/components/AssetListItem";
import { HeroBanner } from "@/components/HeroBanner";
import WebsiteTab from "@/components/WebsiteTab";
import { AddAssetModal } from "@/components/AddAssetModal";
import { Search, Filter, X, BookOpen, ChevronDown, LayoutGrid, Globe, Plus, Trash2, Clock, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type MainTab = "assets" | "website";

export default function Home() {
  const [activeTab, setActiveTab] = useState<MainTab>("assets");
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<AssetCategory | "all">("all");
  const [selectedVertical, setSelectedVertical] = useState<Vertical>("all");
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);

  // Load assets from Supabase on mount.
  useEffect(() => {
    let active = true;
    fetchAssets()
      .then((data) => { if (active) setAssets(data); })
      .catch((err) => console.error("Failed to load assets", err))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  // Optimistic writes below re-fetch from the database if persistence fails,
  // so the UI always reconciles to the source of truth.
  const reloadAssets = useCallback(() => {
    fetchAssets().then(setAssets).catch((err) => console.error("Failed to reload assets", err));
  }, []);

  const handleRemoveAsset = useCallback((assetId: string) => {
    setAssets((prev) => prev.filter((a) => a.id !== assetId));
    if (selectedAssetId === assetId) {
      setSelectedAssetId(null);
    }
    deleteAsset(assetId).catch((err) => { console.error("Failed to delete asset", err); reloadAssets(); });
  }, [selectedAssetId, reloadAssets]);

  const handleAddAsset = useCallback((newAsset: Asset) => {
    setAssets((prev) => [newAsset, ...prev]);
    setSelectedAssetId(newAsset.id);
    setShowAddForm(false);
    insertAsset(newAsset).catch((err) => { console.error("Failed to add asset", err); reloadAssets(); });
  }, [reloadAssets]);

  const handleUpdateAssignee = useCallback((assetId: string, assignee: Assignee) => {
    setAssets((prev) => prev.map((a) => a.id === assetId ? { ...a, assignedTo: assignee } : a));
    updateAsset(assetId, { assignedTo: assignee }).catch((err) => { console.error("Failed to update assignee", err); reloadAssets(); });
  }, [reloadAssets]);

  const handleUpdateHours = useCallback((assetId: string, hours: number) => {
    setAssets((prev) => prev.map((a) => a.id === assetId ? { ...a, totalHours: hours } : a));
    updateAsset(assetId, { totalHours: hours }).catch((err) => { console.error("Failed to update hours", err); reloadAssets(); });
  }, [reloadAssets]);

  const handleUpdateStatus = useCallback((assetId: string, status: AssetStatus) => {
    setAssets((prev) => prev.map((a) => a.id === assetId ? { ...a, status } : a));
    updateAsset(assetId, { status }).catch((err) => { console.error("Failed to update status", err); reloadAssets(); });
  }, [reloadAssets]);

  const handleUpdateApproval = useCallback((assetId: string, approval: ApprovalStatus, notes: string) => {
    setAssets((prev) => prev.map((a) => a.id === assetId ? { ...a, approval, clientNotes: notes } : a));
    updateAsset(assetId, { approval, clientNotes: notes }).catch((err) => { console.error("Failed to update approval", err); reloadAssets(); });
  }, [reloadAssets]);

  const totalHours = useMemo(() => assets.reduce((sum, a) => sum + a.totalHours, 0), [assets]);
  const chrisHours = useMemo(() => assets.filter((a) => a.assignedTo === "Chris").reduce((sum, a) => sum + a.totalHours, 0), [assets]);
  const karinaHours = useMemo(() => assets.filter((a) => a.assignedTo === "Karina").reduce((sum, a) => sum + a.totalHours, 0), [assets]);

  const filteredAssets = useMemo(() => {
    return assets.filter((asset: Asset) => {
      const matchesSearch =
        searchQuery === "" ||
        asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.tags.some((tag: string) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory = selectedCategory === "all" || asset.category === selectedCategory;

      const matchesVertical =
        selectedVertical === "all" || asset.vertical === selectedVertical || asset.vertical === "general";

      return matchesSearch && matchesCategory && matchesVertical;
    });
  }, [searchQuery, selectedCategory, selectedVertical, assets]);

  const selectedAsset = useMemo(() => {
    if (!selectedAssetId) return filteredAssets[0] || null;
    return assets.find((a: Asset) => a.id === selectedAssetId) || filteredAssets[0] || null;
  }, [selectedAssetId, filteredAssets, assets]);

  const handleAssetSelect = useCallback((asset: Asset) => {
    setSelectedAssetId(asset.id);
    setMobileDetailOpen(true);
  }, []);

  const clearFilters = useCallback(() => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedVertical("all");
  }, []);

  const hasActiveFilters = searchQuery !== "" || selectedCategory !== "all" || selectedVertical !== "all";

  const categoryOptions = [
    { value: "all" as const, label: "All Categories" },
    ...Object.entries(CATEGORIES).map(([key, val]) => ({ value: key as AssetCategory, label: val.label })),
  ];

  const verticalOptions = Object.entries(VERTICALS).map(([key, val]) => ({
    value: key as Vertical,
    label: val,
  }));

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* ── Top Navigation Bar ────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-navy border-b border-border">
        <div className="flex items-center justify-between px-4 lg:px-6 h-14">
          <div className="flex items-center gap-3">
            {/* SMM Logo mark */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-red rounded flex items-center justify-center">
                <span className="font-display text-white text-sm font-bold tracking-tight">SM</span>
              </div>
              <span className="hidden sm:block font-display text-white text-lg font-semibold tracking-wide">
                SMM FACILITIES
              </span>
            </div>
            <div className="hidden sm:block h-5 w-px bg-white/20" />
            <span className="hidden sm:block text-white/50 text-xs font-medium tracking-wide uppercase">
              Project Command Center
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="https://www.dropbox.com/home/SMM%20Facilities"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white text-xs font-medium px-3 py-1.5 rounded border border-white/10 hover:border-red/50 transition-colors"
            >
              Open Dropbox
            </a>
          </div>
        </div>

        {/* ── Tab Navigation ─────────────────────────────────── */}
        <div className="flex items-center px-4 lg:px-6 border-t border-white/5">
          <button
            onClick={() => setActiveTab("assets")}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "assets"
                ? "border-red text-white"
                : "border-transparent text-white/50 hover:text-white/80"
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            Asset Dictionary
          </button>
          <button
            onClick={() => setActiveTab("website")}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "website"
                ? "border-red text-white"
                : "border-transparent text-white/50 hover:text-white/80"
            }`}
          >
            <Globe className="w-4 h-4" />
            Website
          </button>
        </div>
      </header>

      {/* ── Tab Content ───────────────────────────────────── */}
      {activeTab === "assets" ? (
        <>
          {/* ── Hero Banner ───────────────────────────────────── */}
          <HeroBanner />

          {/* ── Project Summary Bar ──────────────────────────── */}
          <div className="bg-navy-surface border-b border-border px-4 lg:px-6 py-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Total: <span className="text-foreground font-semibold">{totalHours}h</span></span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <User className="w-3.5 h-3.5" />
                  <span>Chris: <span className="text-foreground font-medium">{chrisHours}h</span></span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <User className="w-3.5 h-3.5" />
                  <span>Karina: <span className="text-foreground font-medium">{karinaHours}h</span></span>
                </div>
              </div>
              <button
                onClick={() => setShowAddForm(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-red hover:bg-red-light text-white rounded transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Asset
              </button>
            </div>
          </div>

          {/* ── Search & Filter Bar ───────────────────────────── */}
          <div className="sticky top-[6.5rem] z-40 bg-navy-surface border-b border-border">
            <div className="px-4 lg:px-6 py-3">
              <div className="flex items-center gap-3">
                {/* Search */}
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search assets by name, tag, or description..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 text-sm bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-red focus:border-red transition-colors placeholder:text-muted-foreground text-foreground"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Desktop Filters */}
                <div className="hidden md:flex items-center gap-2">
                  <div className="relative">
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value as AssetCategory | "all")}
                      className="appearance-none pl-3 pr-8 py-2 text-sm bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-red focus:border-red cursor-pointer text-foreground"
                    >
                      {categoryOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  </div>

                  <div className="relative">
                    <select
                      value={selectedVertical}
                      onChange={(e) => setSelectedVertical(e.target.value as Vertical)}
                      className="appearance-none pl-3 pr-8 py-2 text-sm bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-red focus:border-red cursor-pointer text-foreground"
                    >
                      {verticalOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  </div>

                  {hasActiveFilters && (
                    <button
                      onClick={clearFilters}
                      className="text-xs text-red hover:text-red-light font-medium px-2 py-1 transition-colors"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                {/* Mobile Filter Toggle */}
                <button
                  onClick={() => setFiltersOpen(!filtersOpen)}
                  className="md:hidden flex items-center gap-1.5 px-3 py-2 text-sm border border-border rounded-md hover:bg-muted transition-colors text-foreground"
                >
                  <Filter className="w-4 h-4" />
                  Filters
                  {hasActiveFilters && (
                    <span className="w-1.5 h-1.5 rounded-full bg-red" />
                  )}
                </button>
              </div>

              {/* Mobile Filters Dropdown */}
              <AnimatePresence>
                {filtersOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="md:hidden overflow-hidden"
                  >
                    <div className="flex flex-col gap-2 pt-3">
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value as AssetCategory | "all")}
                        className="w-full px-3 py-2 text-sm bg-input border border-border rounded-md text-foreground"
                      >
                        {categoryOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <select
                        value={selectedVertical}
                        onChange={(e) => setSelectedVertical(e.target.value as Vertical)}
                        className="w-full px-3 py-2 text-sm bg-input border border-border rounded-md text-foreground"
                      >
                        {verticalOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      {hasActiveFilters && (
                        <button onClick={clearFilters} className="text-xs text-red font-medium py-1">
                          Clear all filters
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Results count */}
              <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>
                    {filteredAssets.length} asset{filteredAssets.length !== 1 ? "s" : ""}
                  </span>
                  {selectedCategory !== "all" && (
                    <>
                      <span className="text-border">•</span>
                      <span>{CATEGORIES[selectedCategory]?.label}</span>
                    </>
                  )}
                  {selectedVertical !== "all" && (
                    <>
                      <span className="text-border">•</span>
                      <span>{VERTICALS[selectedVertical]}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ── Main Content: Two-Panel Layout ────────────────── */}
          <div className="flex-1 flex overflow-hidden" style={{ height: "calc(100vh - 18rem)" }}>
            {/* Left Panel: Asset Index */}
            <aside className="w-full lg:w-[380px] xl:w-[420px] lg:border-r border-border bg-background overflow-y-auto sidebar-scroll">
              <div className="divide-y divide-border">
                <AnimatePresence mode="popLayout">
                  {loading ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center justify-center py-16 text-sm text-muted-foreground"
                    >
                      Loading assets…
                    </motion.div>
                  ) : filteredAssets.length > 0 ? (
                    filteredAssets.map((asset: Asset, index: number) => (
                      <motion.div
                        key={asset.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.15, delay: index * 0.03 }}
                      >
                        <AssetListItem
                          asset={asset}
                          isSelected={selectedAsset?.id === asset.id}
                          onClick={() => handleAssetSelect(asset)}
                        />
                      </motion.div>
                    ))
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-col items-center justify-center py-16 px-6 text-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                        <Search className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <p className="text-sm font-medium text-foreground mb-1">No assets found</p>
                      <p className="text-xs text-muted-foreground mb-3">
                        Try adjusting your search or filters
                      </p>
                      <button
                        onClick={clearFilters}
                        className="text-xs text-red hover:text-red-light font-medium transition-colors"
                      >
                        Clear all filters
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </aside>

            {/* Right Panel: Asset Detail (Desktop) */}
            <main className="hidden lg:block flex-1 overflow-y-auto sidebar-scroll bg-card">
              {selectedAsset ? (
                <AssetDetail
                  asset={selectedAsset}
                  onRemove={handleRemoveAsset}
                  onUpdateAssignee={handleUpdateAssignee}
                  onUpdateHours={handleUpdateHours}
                  onUpdateStatus={handleUpdateStatus}
                  onUpdateApproval={handleUpdateApproval}
                />
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                  Select an asset to view details
                </div>
              )}
            </main>
          </div>

          {/* ── Mobile Detail Overlay ─────────────────────────── */}
          <AnimatePresence>
            {mobileDetailOpen && selectedAsset && (
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="lg:hidden fixed inset-0 z-50 bg-background overflow-y-auto"
              >
                <div className="sticky top-0 z-10 bg-background border-b border-border px-4 py-3 flex items-center gap-3">
                  <button
                    onClick={() => setMobileDetailOpen(false)}
                    className="text-sm text-red font-medium flex items-center gap-1"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to list
                  </button>
                </div>
                <AssetDetail
                  asset={selectedAsset}
                  onRemove={handleRemoveAsset}
                  onUpdateAssignee={handleUpdateAssignee}
                  onUpdateHours={handleUpdateHours}
                  onUpdateStatus={handleUpdateStatus}
                  onUpdateApproval={handleUpdateApproval}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </>
      ) : (
        /* ── Website Tab Content ─────────────────────────────── */
        <div className="flex-1 overflow-hidden">
          <WebsiteTab />
        </div>
      )}

      {/* ── Footer ────────────────────────────────────────── */}
      <footer className="border-t border-border bg-navy px-4 lg:px-6 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <span>SMM Facilities — Project Command Center</span>
          <span>Designed by Spark Strategies Group</span>
        </div>
      </footer>

      {/* ── Add Asset Modal ───────────────────────────────── */}
      <AnimatePresence>
        {showAddForm && (
          <AddAssetModal
            onAdd={handleAddAsset}
            onClose={() => setShowAddForm(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
