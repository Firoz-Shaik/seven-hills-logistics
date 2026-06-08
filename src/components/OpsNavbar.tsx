import { useLocation } from "wouter";
import { LayoutDashboard, ArrowLeft } from "lucide-react";

export default function OpsNavbar() {
  const [, setLocation] = useLocation();

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/60 backdrop-blur-md border-b border-border">
      <div className="container-x">
        <div className="flex items-center justify-between h-[60px]">
          {/* Left: Portal Identity */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-brand flex items-center justify-center shadow-sm shrink-0">
              <LayoutDashboard size={17} className="text-white" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display font-semibold text-sm text-foreground tracking-tight">
                Operations Portal
              </span>
              <span className="text-[10px] font-mono text-muted-foreground tracking-[0.22em] uppercase">
                Internal — Seven Hills
              </span>
            </div>
          </div>

          {/* Right: Back link */}
          <button
            onClick={() => setLocation("/")}
            data-testid="ops-nav-back"
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent transition-colors font-medium"
          >
            <ArrowLeft size={14} />
            Public site
          </button>
        </div>
      </div>
    </nav>
  );
}
