import { useState } from "react";
import { LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import LoginModal from "@/components/LoginModal";

const navLinks = [
  { label: "Curriculum", href: "#curriculum" },
  { label: "Mentors", href: "#mentors" },
  { label: "FAQ", href: "#faq" },
];

const Navbar = () => {
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <nav className="container mx-auto flex items-center justify-between h-16 px-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-surface-elevated border border-border flex items-center justify-center">
              <span className="text-lg font-bold text-foreground">⚙</span>
            </div>
            <span className="text-lg font-bold text-foreground">IEEE NSUT</span>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Login Button */}
          <Button
            variant="outlineLight"
            size="default"
            className="rounded-full"
            onClick={() => setLoginOpen(true)}
          >
            <LogIn className="w-4 h-4" />
            Log In
          </Button>
        </nav>
      </header>

      <LoginModal open={loginOpen} onOpenChange={setLoginOpen} />
    </>
  );
};

export default Navbar;
