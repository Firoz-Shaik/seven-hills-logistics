import { useLocation } from "wouter";
import { useState } from "react";
import { ShieldAlert, X } from "lucide-react";

function PortalGuardrail({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onCancel} />

      {/* Dialog */}
      <div className="relative bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-8 animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onCancel}
          data-testid="guardrail-close"
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-xl bg-[#0D3B66]/8 border border-[#0D3B66]/20 flex items-center justify-center shrink-0">
            <ShieldAlert size={22} className="text-[#0D3B66]" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 leading-tight">Employee Access Only</h3>
            <p className="text-xs text-[#398db1] font-semibold">Seven Hills Logistics — Internal Portal</p>
          </div>
        </div>

        <p className="text-slate-600 text-sm leading-relaxed mb-2">
          This portal contains internal operational tools and forms for <strong>Seven Hills Logistics employees only</strong>.
        </p>
        <p className="text-slate-500 text-sm leading-relaxed mb-8">
          If you are not an employee, please return to the public site. Unauthorised access is not permitted.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onCancel}
            data-testid="guardrail-cancel"
            className="flex-1 border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold py-3 rounded-xl text-sm transition-colors"
          >
            Go Back
          </button>
          <button
            onClick={onConfirm}
            data-testid="guardrail-proceed"
            className="flex-1 bg-[#0D3B66] hover:bg-[#1d536f] text-white font-bold py-3 rounded-xl text-sm transition-colors"
          >
            Yes, I'm an Employee →
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Footer() {
  const [, setLocation] = useLocation();
  const [showGuardrail, setShowGuardrail] = useState(false);

  const navigateTo = (path: string) => {
    setLocation(path);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const scrollToSection = (hash: string) => {
    if (window.location.pathname !== "/") {
      setLocation("/");
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 200);
    } else {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handlePortalClick = () => {
    setShowGuardrail(true);
  };

  const handleGuardrailConfirm = () => {
    setShowGuardrail(false);
    navigateTo("/operations");
  };

  return (
    <>
      {showGuardrail && (
        <PortalGuardrail
          onConfirm={handleGuardrailConfirm}
          onCancel={() => setShowGuardrail(false)}
        />
      )}

      <footer id="site-footer" className="bg-[#06090f] border-t border-white/10 pt-16 pb-24 md:pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Seven Hills Logistics</h3>
              <p className="text-[#398db1] text-sm font-semibold tracking-wider uppercase mb-4">Delivering Smiles</p>
              <p className="text-slate-400 text-sm leading-relaxed">
              India's trusted last-mile delivery partner for Ecommerce and D2C brands.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Services</h4>
              <ul className="space-y-3">
                <li><button onClick={() => scrollToSection("services")} className="text-slate-400 hover:text-[#398db1] transition-colors text-sm text-left">E-commerce & D2C</button></li>
                <li><button onClick={() => scrollToSection("services")} className="text-slate-400 hover:text-[#398db1] transition-colors text-sm text-left">Hyperlocal Delivery</button></li>
                <li><button onClick={() => scrollToSection("services")} className="text-slate-400 hover:text-[#398db1] transition-colors text-sm text-left">SME & Personal Courier</button></li>
                <li><button onClick={() => scrollToSection("key-solutions")} className="text-slate-400 hover:text-[#398db1] transition-colors text-sm text-left">Key Solutions</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Legal</h4>
              <ul className="space-y-3">
                <li>
                  <button
                    onClick={() => navigateTo("/privacy")}
                    className="text-slate-400 hover:text-[#398db1] transition-colors text-sm text-left"
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
              <ul className="space-y-3">
                <li className="text-slate-400 text-sm">
                  Phone: <a href="tel:+919701401654" className="hover:text-[#398db1] transition-colors">+91 9701401654</a>
                </li>
                <li className="text-slate-400 text-sm">
                  Email: <a href="mailto:vijay@sevenhillslogistics.in" className="hover:text-[#398db1] transition-colors">vijay@sevenhillslogistics.in</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">© 2025 Seven Hills Logistics. All rights reserved.</p>
            <button
              onClick={handlePortalClick}
              data-testid="footer-internal-portal"
              className="text-slate-600 text-xs hover:text-slate-400 transition-colors"
            >
              Internal Portal
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
