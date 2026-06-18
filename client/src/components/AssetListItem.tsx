/**
 * AssetListItem — Compact list row for the sidebar asset index
 * SMM Command Center: dark theme with red accent indicators
 */

import { type Asset, CATEGORIES, VERTICALS } from "@/lib/assets-data";
import { FileText, Image, BookOpen, Palette, Globe, Share2, ClipboardCheck, AlertTriangle, CheckCircle, Clock } from "lucide-react";

const categoryIcons: Record<string, React.ReactNode> = {
  cvpa: <Palette className="w-4 h-4" />,
  template: <FileText className="w-4 h-4" />,
  brand: <BookOpen className="w-4 h-4" />,
  logo: <Image className="w-4 h-4" />,
  website: <Globe className="w-4 h-4" />,
  social: <Share2 className="w-4 h-4" />,
  audit: <ClipboardCheck className="w-4 h-4" />,
};

const borderColors: Record<string, string> = {
  cvpa: "border-l-red",
  template: "border-l-smoke-dim",
  brand: "border-l-smoke-dim",
  logo: "border-l-red-light",
  website: "border-l-smoke-dim",
  social: "border-l-red",
  audit: "border-l-smoke-dim",
};

const statusIcons: Record<string, React.ReactNode> = {
  active: <CheckCircle className="w-3 h-3 text-green-400" />,
  "needs-work": <AlertTriangle className="w-3 h-3 text-yellow-400" />,
  critical: <AlertTriangle className="w-3 h-3 text-red" />,
  "in-progress": <Clock className="w-3 h-3 text-blue-400" />,
};

interface AssetListItemProps {
  asset: Asset;
  isSelected: boolean;
  onClick: () => void;
}

export function AssetListItem({ asset, isSelected, onClick }: AssetListItemProps) {
  const cat = CATEGORIES[asset.category];

  return (
    <button
      onClick={onClick}
      className={`
        w-full text-left px-4 py-3.5 border-l-[3px] transition-all duration-150
        ${borderColors[asset.category]}
        ${isSelected
          ? "bg-accent border-l-red"
          : "hover:bg-accent/50"
        }
      `}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className={`
          mt-0.5 flex-shrink-0 w-8 h-8 rounded flex items-center justify-center
          ${isSelected ? "bg-red text-white" : "bg-muted text-muted-foreground"}
          transition-colors
        `}>
          {categoryIcons[asset.category]}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className={`text-sm font-semibold leading-tight truncate ${isSelected ? "text-white" : "text-foreground"}`}>
              {asset.name}
            </h3>
            {asset.status && statusIcons[asset.status]}
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className={`
              text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded
              ${cat.bgColor} ${cat.color}
            `}>
              {cat.label}
            </span>
            {asset.vertical !== "general" && (
              <span className="text-[10px] text-muted-foreground">
                {VERTICALS[asset.vertical]}
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
            {asset.description}
          </p>
        </div>

        {/* Right column: assignee + hours */}
        <div className="flex-shrink-0 flex flex-col items-end gap-1 mt-0.5">
          {asset.assignedTo !== "Unassigned" && (
            <span className="text-[10px] font-medium text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
              {asset.assignedTo}
            </span>
          )}
          {asset.totalHours > 0 && (
            <span className="text-[10px] font-mono text-muted-foreground">
              {asset.totalHours}h
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
