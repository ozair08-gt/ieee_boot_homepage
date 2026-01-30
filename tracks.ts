import type { TrackType } from "@/components/TrackIcon";

export interface Track {
  id: TrackType;
  title: string;
  subtitle: string;
  badgeLabel: string;
  description: string;
  bulletPoints: string[][];
}

export const tracksData: Track[] = [
  {
    id: "algoverse",
    title: "Algoverse",
    subtitle: "MASTER THE LOGIC",
    badgeLabel: "MASTER THE LOGIC",
    description: "Deep dive into Data Structures and Algorithms. From basic arrays to complex dynamic programming.",
    bulletPoints: [
      ["DSA Fundamentals", "Competitive Programming"],
      ["Graph Theory", "Logic Puzzles"],
    ],
  },
  {
    id: "webwizard",
    title: "Web-Wizard",
    subtitle: "CRAFT THE WEB",
    badgeLabel: "CRAFT THE WEB",
    description: "The journey from HTML tags to full-stack React applications. Learn modern UI/UX principles.",
    bulletPoints: [
      ["React & Tailwind", "Next.js 14"],
      ["Backend Integration", "UI/UX Design"],
    ],
  },
  {
    id: "neural",
    title: "Neural-Nexus",
    subtitle: "PREDICT THE FUTURE",
    badgeLabel: "PREDICT THE FUTURE",
    description: "Explore the world of AI and ML. Train models, understand neural networks, and dive into tech.",
    bulletPoints: [
      ["Python for AI", "Neural Networks"],
      ["Computer Vision", "Generative AI"],
    ],
  },
  {
    id: "waveworks",
    title: "WaveWorks",
    subtitle: "BRIDGE THE GAP",
    badgeLabel: "BRIDGE THE GAP",
    description: "Connect software with hardware. Master IoT and build physical devices.",
    bulletPoints: [
      ["Arduino & ESP32", "IoT Architectures"],
      ["Signal Processing", "Circuit Design"],
    ],
  },
];

export const statsData = [
  { value: "400+", label: "Students Trained" },
  { value: "4 Weeks", label: "Program Duration" },
  { value: "20+", label: "Expert Mentors" },
];
