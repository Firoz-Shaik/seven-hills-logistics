import { FileSearch, RotateCcw, Search, Monitor, Package, Key } from "lucide-react";

const formCards = [
  {
    icon: FileSearch,
    title: "MH - DH BRSNR DESK FORM",
    description: "Forward BRSNR desk investigation form for MH/DH operations",
    formUrl:
      "https://docs.google.com/forms/d/1sZm8gwqQeNWcb8SMyYJ0D24W6_JTJeQiFe24eC8CKvU/viewform",
    tag: "FW-BRSNR",
  },
  {
    icon: RotateCcw,
    title: "Reverse BRSNR Form",
    description: "Reverse BRSNR case investigation and evidence submission",
    formUrl:
      "https://docs.google.com/forms/d/1XCL1oLAFYfuemfdAc1tnownXs27-JI4w-ynQG6jmwF8/viewform",
    tag: "REV-BRSNR",
  },
  {
    icon: Search,
    title: "ODH - FST/OBD Fail Investigations form",
    description: "FST, OBD, and BRM investigation form with evidence upload",
    formUrl:
      "https://docs.google.com/forms/d/1sahUOQh_W1i7MEsoZo1jg_HA0Nhf0v6phXhQOSznQvQ/viewform",
    tag: "FST/OBD/BRM",
  },
  {
    icon: Monitor,
    title: "Tech Issues : ODH/MDH",
    description: "Report technical issues at ODH or MDH hubs",
    formUrl:
      "https://docs.google.com/forms/d/19ej4uqMcOR4-IHfi6NFGt5_2O839GSh1_FHmDvoHDPI/viewform",
    tag: "TECH ISSUES",
  },
  {
    icon: Package,
    title: "CONSUMABLES / STATIONARY ISSUE",
    description: "Report consumable or stationery shortages at hubs",
    formUrl:
      "https://docs.google.com/forms/d/17ubEa7iXP7OGXvGAo4B_pXCd_z643R7-ioKwoyW6saA/viewform",
    tag: "CONSUMABLES",
  },
  {
    icon: Key,
    title: "IT Tool Creation",
    description: "Submit IT tool login creation details for hub staff",
    formUrl:
      "https://docs.google.com/forms/d/1TaVEkXddhEsU_lVvAsuLrmd-vNRhaWLzzfgQNGfIxF0/viewform",
    tag: "IT TOOL",
  },
];

export default function Operations() {
  return (
    <div className="min-h-screen bg-background pt-[60px] pb-20">
      <div className="bg-gradient-hero border-b border-border py-12">
        <div className="container-x">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-[7px] h-[7px] rounded-full bg-accent animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-accent">
              Internal Use Only
            </span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-semibold text-foreground tracking-tight mb-2">
            Operations Portal
          </h1>
          <p className="text-muted-foreground text-sm">
            Internal forms and operational workflows for Seven Hills Logistics
          </p>
        </div>
      </div>

      <div className="container-x pt-10 pb-2">
        <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted-foreground">
          Dashboard
        </p>
        <h2 className="font-display text-xl font-semibold text-foreground mt-1">
          Choose an operational form.
        </h2>
        <p className="text-muted-foreground text-sm mt-1">
          Each form opens in Google Forms in a new tab. Submit there — responses go to the
          central operations sheet.
        </p>
      </div>

      <div className="container-x py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl">
          {formCards.map((card, i) => (
            <div
              key={card.tag}
              className="group bg-card border border-border rounded-2xl p-7 hover:border-accent/60 shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col"
              data-testid={`card-operation-${i}`}
            >
              <div className="flex items-start justify-between mb-5">
                <div className="w-11 h-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-200 shrink-0">
                  <card.icon size={20} />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                  {card.tag}
                </span>
              </div>
              <h3 className="font-display font-semibold text-card-foreground text-[15px] mb-2 leading-snug">
                {card.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                {card.description}
              </p>
              <a
                href={card.formUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`button-open-form-${i}`}
                className="mt-6 w-full text-sm font-medium text-accent hover:text-foreground flex items-center gap-1 group/btn transition-colors"
              >
                Open form
                <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
