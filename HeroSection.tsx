import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import TrackCard from "@/components/TrackCard";
import TrackBadge from "@/components/TrackBadge";
import { tracksData } from "@/data/tracks";
import type { TrackType } from "@/components/TrackIcon";

const HeroSection = () => {
  const [activeTrack, setActiveTrack] = useState<TrackType>("algoverse");
  
  const currentTrack = tracksData.find((t) => t.id === activeTrack)!;

  const buttonVariantMap: Record<TrackType, "algoverse" | "webwizard" | "neural" | "waveworks"> = {
    algoverse: "algoverse",
    webwizard: "webwizard",
    neural: "neural",
    waveworks: "waveworks",
  };

  return (
    <section className="min-h-screen pt-24 pb-16 flex items-center">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div className="space-y-8">
            {/* Badge */}
            <TrackBadge track={activeTrack} label={currentTrack.badgeLabel} />

            {/* Title */}
            <h1 className="text-display-sm lg:text-display text-foreground leading-none">
              {currentTrack.title}
            </h1>

            {/* Description */}
            <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
              {currentTrack.description}
            </p>

            {/* Bullet Points */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              {currentTrack.bulletPoints.flat().map((point) => (
                <div key={point} className="bullet-point">
                  {point}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex items-center gap-4 pt-2">
              <Button variant={buttonVariantMap[activeTrack]} size="lg">
                Login to Enter
                <ChevronRight className="w-4 h-4" />
              </Button>
              <Button variant="white" size="lg">
                Learn More
              </Button>
            </div>
          </div>

          {/* Right: Track Cards Grid */}
          <div className="grid grid-cols-2 gap-4">
            {tracksData.map((track) => (
              <TrackCard
                key={track.id}
                track={track.id}
                title={track.title}
                subtitle={track.subtitle}
                isActive={activeTrack === track.id}
                onClick={() => setActiveTrack(track.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
