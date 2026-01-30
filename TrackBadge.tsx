import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TrackType } from "./TrackIcon";

interface TrackBadgeProps {
  track: TrackType;
  label: string;
}

const colorMap = {
  algoverse: "text-track-algoverse",
  webwizard: "text-track-webwizard",
  neural: "text-track-neural",
  waveworks: "text-track-waveworks",
};

const TrackBadge = ({ track, label }: TrackBadgeProps) => {
  return (
    <div className="badge-label">
      <Sparkles className={cn("w-3.5 h-3.5", colorMap[track])} />
      <span className={colorMap[track]}>{label}</span>
    </div>
  );
};

export default TrackBadge;
