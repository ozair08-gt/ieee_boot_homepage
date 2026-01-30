import { Terminal, Globe, Brain, Waves } from "lucide-react";
import { cn } from "@/lib/utils";

export type TrackType = "algoverse" | "webwizard" | "neural" | "waveworks";

interface TrackIconProps {
  track: TrackType;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const iconMap = {
  algoverse: Terminal,
  webwizard: Globe,
  neural: Brain,
  waveworks: Waves,
};

const colorMap = {
  algoverse: "text-track-algoverse",
  webwizard: "text-track-webwizard",
  neural: "text-track-neural",
  waveworks: "text-track-waveworks",
};

const bgMap = {
  algoverse: "bg-track-algoverse/20",
  webwizard: "bg-track-webwizard/20",
  neural: "bg-track-neural/20",
  waveworks: "bg-track-waveworks/20",
};

const sizeMap = {
  sm: "w-10 h-10",
  md: "w-12 h-12",
  lg: "w-14 h-14",
};

const iconSizeMap = {
  sm: "w-5 h-5",
  md: "w-6 h-6",
  lg: "w-7 h-7",
};

const TrackIcon = ({ track, size = "md", className }: TrackIconProps) => {
  const Icon = iconMap[track];
  
  return (
    <div
      className={cn(
        "rounded-xl flex items-center justify-center",
        sizeMap[size],
        bgMap[track],
        className
      )}
    >
      <Icon className={cn(iconSizeMap[size], colorMap[track])} />
    </div>
  );
};

export default TrackIcon;
