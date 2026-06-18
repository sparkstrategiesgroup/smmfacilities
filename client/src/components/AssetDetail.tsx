/**
 * AssetDetail — Full detail view for a selected asset
 * SMM Command Center: dark industrial spec sheet with red accents
 * Includes: Assigned To, Total Hours, Status dropdown, Client Approval, Remove
 */

import { type Asset, type Assignee, type AssetStatus, type ApprovalStatus, CATEGORIES, VERTICALS } from "@/lib/assets-data";
import { ExternalLink, Download, Copy, Check, FileText, Ruler, HardDrive, Calendar, Tag, MapPin, Layers, AlertTriangle, CheckCircle, Clock, User, Trash2, ThumbsUp, ThumbsDown, MessageSquare } from "lucide-react";
import { useState, useCallback } from "react";
import { motion } from "framer-motion";

interface AssetDetailProps {
  asset: Asset;
  onRemove?: (assetId: string) => void;
  onUpdateAssignee?: (assetId: string, assignee: Assignee) => void;
  onUpdateHours?: (assetId: string, hours: number) => void;
  onUpdateStatus?: (assetId: string, status: AssetStatus) => void;
  onUpdateApproval?: (assetId: string, approval: ApprovalStatus, notes: string) => void;
}

const statusConfig: Record<AssetStatus, { label: string; color: string; icon: React.ReactNode }> = {
  active: { label: "Active", color: "text-green-400 bg-green-400/10 border-green-400/30", icon: <CheckCircle className="w-3.5 h-3.5" /> },
  "needs-work": { label: "Needs Work", color: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30", icon: <AlertTriangle className="w-3.5 h-3.5" /> },
  critical: { label: "Critical", color: "text-red bg-red/10 border-red/30", icon: <AlertTriangle className="w-3.5 h-3.5" /> },
  "in-progress": { label: "In Progress", color: "text-blue-400 bg-blue-400/10 border-blue-400/30", icon: <Clock className="w-3.5 h-3.5" /> },
};

const approvalConfig: Record<ApprovalStatus, { label: string; color: string; bgColor: string }> = {
  pending: { label: "Pending Review", color: "text-yellow-400", bgColor: "bg-yellow-400/10 border-yellow-400/30" },
  approved: { label: "Approved", color: "text-green-400", bgColor: "bg-green-400/10 border-green-400/30" },
  denied: { label: "Changes Requested", color: "text-red", bgColor: "bg-red/10 border-red/30" },
};

export function AssetDetail({ asset, onRemove, onUpdateAssignee, onUpdateHours, onUpdateStatus, onUpdateApproval }: AssetDetailProps) {
  const [copied, setCopied] = useState(false);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [notesInput, setNotesInput] = useState(asset.clientNotes || "");
  const [showNotesForm, setShowNotesForm] = useState(false);
  const cat = CATEGORIES[asset.category];

  const copyLink = useCallback(() => {
    navigator.clipboard.writeText(asset.dropboxLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [asset.dropboxLink]);

  const status = statusConfig[asset.status];
  const approval = approvalConfig[asset.approval];

  const handleApproval = (newApproval: ApprovalStatus) => {
    onUpdateApproval?.(asset.id, newApproval, notesInput);
    setShowNotesForm(false);
  };

  return (
    <motion.div
      key={asset.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="p-6 lg:p-8 max-w-3xl"
    >
      {/* Category badge + Status */}
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <span className={`
          text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded
          ${cat.bgColor} ${cat.color}
        `}>
          {cat.label}
        </span>
        {asset.vertical !== "general" && (
          <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground px-2 py-1 rounded bg-muted">
            {VERTICALS[asset.vertical]}
          </span>
        )}
        {/* Approval badge */}
        <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded border ${approval.bgColor} ${approval.color}`}>
          {asset.approval === "approved" && <ThumbsUp className="w-3 h-3" />}
          {asset.approval === "denied" && <ThumbsDown className="w-3 h-3" />}
          {asset.approval === "pending" && <Clock className="w-3 h-3" />}
          {approval.label}
        </span>
      </div>

      {/* Asset Name */}
      <h2 className="font-display text-3xl lg:text-4xl font-bold text-white leading-tight mb-3 tracking-tight">
        {asset.name}
      </h2>

      {/* Description */}
      <p className="text-sm lg:text-base text-foreground/80 leading-relaxed mb-8">
        {asset.description}
      </p>

      {/* ── Status + Assignment + Hours ────────────────── */}
      <div className="mb-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="border border-border rounded-lg p-4 bg-card">
          <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2 flex items-center gap-1.5">
            <AlertTriangle className="w-3 h-3" />
            Status
          </label>
          <select
            value={asset.status}
            onChange={(e) => onUpdateStatus?.(asset.id, e.target.value as AssetStatus)}
            className="mt-2 w-full px-3 py-2 text-sm bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-red focus:border-red cursor-pointer text-foreground font-medium"
          >
            <option value="in-progress">In Progress</option>
            <option value="active">Active</option>
            <option value="needs-work">Needs Work</option>
            <option value="critical">Critical</option>
          </select>
        </div>
        <div className="border border-border rounded-lg p-4 bg-card">
          <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2 flex items-center gap-1.5">
            <User className="w-3 h-3" />
            Assigned To
          </label>
          <select
            value={asset.assignedTo}
            onChange={(e) => onUpdateAssignee?.(asset.id, e.target.value as Assignee)}
            className="mt-2 w-full px-3 py-2 text-sm bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-red focus:border-red cursor-pointer text-foreground font-medium"
          >
            <option value="Chris">Chris</option>
            <option value="Karina">Karina</option>
            <option value="Unassigned">Unassigned</option>
          </select>
        </div>
        <div className="border border-border rounded-lg p-4 bg-card">
          <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2 flex items-center gap-1.5">
            <Clock className="w-3 h-3" />
            Total Hours
          </label>
          <input
            type="number"
            min={0}
            step={0.5}
            value={asset.totalHours}
            onChange={(e) => onUpdateHours?.(asset.id, parseFloat(e.target.value) || 0)}
            className="mt-2 w-full px-3 py-2 text-sm bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-red focus:border-red text-foreground font-mono font-medium"
          />
        </div>
      </div>

      {/* ── Client Approval Section ────────────────────── */}
      <div className="mb-8">
        <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
          <span className="w-4 h-[2px] bg-red" />
          Client Approval
        </h3>
        <div className="border border-border rounded-lg p-5 bg-card">
          {/* Current approval status */}
          <div className="flex items-center gap-3 mb-4">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded border ${approval.bgColor} ${approval.color}`}>
              {asset.approval === "approved" && <ThumbsUp className="w-3.5 h-3.5" />}
              {asset.approval === "denied" && <ThumbsDown className="w-3.5 h-3.5" />}
              {asset.approval === "pending" && <Clock className="w-3.5 h-3.5" />}
              {approval.label}
            </span>
          </div>

          {/* Client notes display */}
          {asset.clientNotes && (
            <div className="mb-4 p-3 bg-muted/50 rounded-md border border-border">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5">
                <MessageSquare className="w-3 h-3" />
                Client Notes
              </div>
              <p className="text-sm text-foreground/80 leading-relaxed">{asset.clientNotes}</p>
            </div>
          )}

          {/* Approval actions */}
          {!showNotesForm ? (
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleApproval("approved")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
                  asset.approval === "approved"
                    ? "bg-green-400/20 text-green-400 border border-green-400/50"
                    : "bg-muted text-muted-foreground hover:bg-green-400/10 hover:text-green-400 border border-border hover:border-green-400/30"
                }`}
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                Approve
              </button>
              <button
                onClick={() => handleApproval("denied")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
                  asset.approval === "denied"
                    ? "bg-red/20 text-red border border-red/50"
                    : "bg-muted text-muted-foreground hover:bg-red/10 hover:text-red border border-border hover:border-red/30"
                }`}
              >
                <ThumbsDown className="w-3.5 h-3.5" />
                Request Changes
              </button>
              <button
                onClick={() => { setShowNotesForm(true); setNotesInput(asset.clientNotes || ""); }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md bg-muted text-muted-foreground hover:text-foreground border border-border transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                {asset.clientNotes ? "Edit Notes" : "Add Notes"}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <textarea
                value={notesInput}
                onChange={(e) => setNotesInput(e.target.value)}
                placeholder="Add feedback, revision requests, or approval notes..."
                rows={3}
                className="w-full px-3 py-2.5 text-sm bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-red text-foreground placeholder:text-muted-foreground resize-none"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => handleApproval("approved")}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-green-400/20 text-green-400 border border-green-400/30 rounded-md hover:bg-green-400/30 transition-colors"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  Approve with Notes
                </button>
                <button
                  onClick={() => handleApproval("denied")}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-red/20 text-red border border-red/30 rounded-md hover:bg-red/30 transition-colors"
                >
                  <ThumbsDown className="w-3.5 h-3.5" />
                  Deny with Notes
                </button>
                <button
                  onClick={() => setShowNotesForm(false)}
                  className="px-4 py-2 text-xs font-medium text-muted-foreground hover:text-foreground border border-border rounded-md transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Specifications Table ────────────────────────── */}
      <div className="mb-8">
        <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
          <span className="w-4 h-[2px] bg-red" />
          Specifications
        </h3>
        <div className="border border-border rounded-lg overflow-hidden bg-card">
          <table className="w-full text-sm">
            <tbody className="divide-y divide-border">
              <tr>
                <td className="px-4 py-3 text-muted-foreground font-medium w-40 bg-muted/30">
                  <div className="flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5" />
                    Category
                  </div>
                </td>
                <td className="px-4 py-3 font-medium text-foreground">{cat.label}</td>
              </tr>
              {asset.vertical !== "general" && (
                <tr>
                  <td className="px-4 py-3 text-muted-foreground font-medium bg-muted/30">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5" />
                      Vertical
                    </div>
                  </td>
                  <td className="px-4 py-3 font-medium text-foreground">{VERTICALS[asset.vertical]}</td>
                </tr>
              )}
              <tr>
                <td className="px-4 py-3 text-muted-foreground font-medium bg-muted/30">
                  <div className="flex items-center gap-2">
                    <HardDrive className="w-3.5 h-3.5" />
                    File Size
                  </div>
                </td>
                <td className="px-4 py-3 font-mono text-sm text-foreground">{asset.size}</td>
              </tr>
              {asset.dimensions && (
                <tr>
                  <td className="px-4 py-3 text-muted-foreground font-medium bg-muted/30">
                    <div className="flex items-center gap-2">
                      <Ruler className="w-3.5 h-3.5" />
                      Dimensions
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-sm text-foreground">{asset.dimensions}</td>
                </tr>
              )}
              <tr>
                <td className="px-4 py-3 text-muted-foreground font-medium bg-muted/30">
                  <div className="flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5" />
                    Formats
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1.5">
                    {asset.format.map((fmt) => (
                      <span
                        key={fmt}
                        className="inline-block px-2 py-0.5 text-[11px] font-mono font-medium bg-red/10 text-red-light rounded"
                      >
                        .{fmt.toLowerCase()}
                      </span>
                    ))}
                  </div>
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-muted-foreground font-medium bg-muted/30">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5" />
                    Last Updated
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-foreground">{asset.lastUpdated}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Where to Use ────────────────────────────────── */}
      <div className="mb-8">
        <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
          <span className="w-4 h-[2px] bg-red" />
          Where to Use
        </h3>
        <div className="border border-border rounded-lg p-4 bg-card">
          <p className="text-sm leading-relaxed text-foreground/80">
            {asset.whereToUse}
          </p>
        </div>
      </div>

      {/* ── Tags ────────────────────────────────────────── */}
      <div className="mb-8">
        <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
          <span className="w-4 h-[2px] bg-red" />
          Tags
        </h3>
        <div className="flex flex-wrap gap-2">
          {asset.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-muted text-muted-foreground rounded-full"
            >
              <Tag className="w-3 h-3" />
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* ── Access Asset ───────────────────────────── */}
      <div className="border-t border-border pt-6">
        <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
          <span className="w-4 h-[2px] bg-red" />
          Access Asset
        </h3>
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={asset.dropboxLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-red text-white text-sm font-semibold rounded-md hover:bg-red-light transition-colors red-glow"
          >
            <Download className="w-4 h-4" />
            {asset.category === "website" || asset.category === "social" ? "Visit Page" : "Open in Dropbox"}
            <ExternalLink className="w-3.5 h-3.5 opacity-60" />
          </a>
          <button
            onClick={copyLink}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-border text-sm font-medium rounded-md hover:bg-muted transition-colors text-foreground"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-green-400" />
                Link Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Link
              </>
            )}
          </button>
        </div>
      </div>

      {/* ── Remove Asset ───────────────────────────── */}
      {onRemove && (
        <div className="border-t border-border mt-8 pt-6">
          {!confirmRemove ? (
            <button
              onClick={() => setConfirmRemove(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-red/70 hover:text-red border border-red/20 hover:border-red/50 rounded-md transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Remove this asset
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground">Are you sure?</span>
              <button
                onClick={() => onRemove(asset.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-red text-white rounded-md hover:bg-red-light transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Yes, remove
              </button>
              <button
                onClick={() => setConfirmRemove(false)}
                className="px-4 py-2 text-xs font-medium text-muted-foreground hover:text-foreground border border-border rounded-md transition-colors"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}
