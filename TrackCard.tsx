import { cn } from "@/lib/utils";
import TrackIcon, { type TrackType } from "./TrackIcon";

interface TrackCardProps {
  track: TrackType;
  title: string;
  subtitle: string;
  isActive: boolean;
  onClick: () => void;
}

const TrackCard = ({ track, title, subtitle, isActive, onClick }: TrackCardProps) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "track-card text-left w-full cursor-pointer",
        isActive && "track-card-active"
      )}
    >
      <div className="flex flex-col gap-3">
        <TrackIcon track={track} size="md" />
        <div>
          <h3 className="font-semibold text-foreground">{title}</h3>
          <p className="text-xs text-muted-foreground uppercase tracking-wider mt-0.5">
            {subtitle}
          </p>
        </div>
      </div>
    </button>
  );
};

export default TrackCard;
