/**
 * AddAssetModal — Form to add a new asset to the dictionary
 * SMM Command Center styling
 */

import { useState } from "react";
import { createEmptyAsset, CATEGORIES, VERTICALS, type Asset, type AssetCategory, type Vertical, type Assignee, type FileFormat } from "@/lib/assets-data";
import { X, Plus } from "lucide-react";
import { motion } from "framer-motion";

interface AddAssetModalProps {
  onAdd: (asset: Asset) => void;
  onClose: () => void;
}

const FORMAT_OPTIONS: FileFormat[] = ["PDF", "PPTX", "KEY", "AI", "EPS", "PNG", "SVG", "JPG", "DOCX", "INDD", "URL", "WEBP", "MP4"];

export function AddAssetModal({ onAdd, onClose }: AddAssetModalProps) {
  const [asset, setAsset] = useState<Asset>(createEmptyAsset());
  const [tagInput, setTagInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!asset.name.trim()) return;
    onAdd(asset);
  };

  const addTag = () => {
    if (tagInput.trim() && !asset.tags.includes(tagInput.trim())) {
      setAsset({ ...asset, tags: [...asset.tags, tagInput.trim()] });
      setTagInput("");
    }
  };

  const removeTag = (tag: string) => {
    setAsset({ ...asset, tags: asset.tags.filter((t) => t !== tag) });
  };

  const toggleFormat = (fmt: FileFormat) => {
    if (asset.format.includes(fmt)) {
      setAsset({ ...asset, format: asset.format.filter((f) => f !== fmt) });
    } else {
      setAsset({ ...asset, format: [...asset.format, fmt] });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[85vh] overflow-y-auto bg-card border border-border rounded-xl shadow-2xl"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-card border-b border-border px-6 py-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-white">Add New Asset</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Name */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">
              Asset Name *
            </label>
            <input
              type="text"
              value={asset.name}
              onChange={(e) => setAsset({ ...asset, name: e.target.value })}
              placeholder="e.g., CVPA Wall Poster"
              className="w-full px-3 py-2.5 text-sm bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-red focus:border-red text-foreground placeholder:text-muted-foreground"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">
              Description
            </label>
            <textarea
              value={asset.description}
              onChange={(e) => setAsset({ ...asset, description: e.target.value })}
              placeholder="Brief description of the asset..."
              rows={3}
              className="w-full px-3 py-2.5 text-sm bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-red focus:border-red text-foreground placeholder:text-muted-foreground resize-none"
            />
          </div>

          {/* Category + Vertical */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">
                Category
              </label>
              <select
                value={asset.category}
                onChange={(e) => setAsset({ ...asset, category: e.target.value as AssetCategory })}
                className="w-full px-3 py-2.5 text-sm bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-red text-foreground cursor-pointer"
              >
                {Object.entries(CATEGORIES).map(([key, val]) => (
                  <option key={key} value={key}>{val.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">
                Vertical
              </label>
              <select
                value={asset.vertical}
                onChange={(e) => setAsset({ ...asset, vertical: e.target.value as Vertical })}
                className="w-full px-3 py-2.5 text-sm bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-red text-foreground cursor-pointer"
              >
                {Object.entries(VERTICALS).filter(([k]) => k !== "all").map(([key, val]) => (
                  <option key={key} value={key}>{val}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Assigned To + Hours */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">
                Assigned To
              </label>
              <select
                value={asset.assignedTo}
                onChange={(e) => setAsset({ ...asset, assignedTo: e.target.value as Assignee })}
                className="w-full px-3 py-2.5 text-sm bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-red text-foreground cursor-pointer"
              >
                <option value="Chris">Chris</option>
                <option value="Karina">Karina</option>
                <option value="Unassigned">Unassigned</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">
                Total Hours
              </label>
              <input
                type="number"
                min={0}
                step={0.5}
                value={asset.totalHours}
                onChange={(e) => setAsset({ ...asset, totalHours: parseFloat(e.target.value) || 0 })}
                className="w-full px-3 py-2.5 text-sm bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-red text-foreground font-mono"
              />
            </div>
          </div>

          {/* Size + Dimensions */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">
                File Size
              </label>
              <input
                type="text"
                value={asset.size}
                onChange={(e) => setAsset({ ...asset, size: e.target.value })}
                placeholder="e.g., 2.4 MB"
                className="w-full px-3 py-2.5 text-sm bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-red text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">
                Dimensions
              </label>
              <input
                type="text"
                value={asset.dimensions || ""}
                onChange={(e) => setAsset({ ...asset, dimensions: e.target.value })}
                placeholder='e.g., 24" x 36"'
                className="w-full px-3 py-2.5 text-sm bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-red text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          {/* Formats */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2 block">
              File Formats
            </label>
            <div className="flex flex-wrap gap-1.5">
              {FORMAT_OPTIONS.map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => toggleFormat(fmt)}
                  className={`px-2.5 py-1 text-[11px] font-mono font-medium rounded transition-colors ${
                    asset.format.includes(fmt)
                      ? "bg-red text-white"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  .{fmt.toLowerCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Where to Use */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">
              Where to Use
            </label>
            <textarea
              value={asset.whereToUse}
              onChange={(e) => setAsset({ ...asset, whereToUse: e.target.value })}
              placeholder="Describe where this asset should be used..."
              rows={2}
              className="w-full px-3 py-2.5 text-sm bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-red focus:border-red text-foreground placeholder:text-muted-foreground resize-none"
            />
          </div>

          {/* Dropbox Link */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">
              Dropbox Link
            </label>
            <input
              type="url"
              value={asset.dropboxLink}
              onChange={(e) => setAsset({ ...asset, dropboxLink: e.target.value })}
              placeholder="https://www.dropbox.com/..."
              className="w-full px-3 py-2.5 text-sm bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-red text-foreground placeholder:text-muted-foreground"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">
              Tags
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTag(); } }}
                placeholder="Add a tag..."
                className="flex-1 px-3 py-2 text-sm bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-red text-foreground placeholder:text-muted-foreground"
              />
              <button
                type="button"
                onClick={addTag}
                className="px-3 py-2 bg-muted text-muted-foreground hover:text-foreground rounded-md transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            {asset.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {asset.tags.map((tag) => (
                  <span key={tag} className="inline-flex items-center gap-1 px-2 py-0.5 text-xs bg-muted text-muted-foreground rounded-full">
                    {tag}
                    <button type="button" onClick={() => removeTag(tag)} className="hover:text-red transition-colors">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Submit */}
          <div className="pt-4 border-t border-border flex gap-3">
            <button
              type="submit"
              className="flex-1 px-5 py-2.5 bg-red text-white text-sm font-semibold rounded-md hover:bg-red-light transition-colors"
            >
              Add Asset
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 border border-border text-sm font-medium rounded-md hover:bg-muted transition-colors text-foreground"
            >
              Cancel
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
