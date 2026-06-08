import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-mono uppercase tracking-[0.22em] text-accent mb-3">{children}</p>;
}

const contactBlocks = [
  {
    icon: MapPin,
    label: "Corporate Hub",
    content: (
      <p className="text-muted-foreground text-sm leading-relaxed">
        5-9-8, Ground Floor Building,<br />
        Grama Devatha Road, Repalle,<br />
        Bapatla, Andhra Pradesh 522265
      </p>
    ),
  },
  {
    icon: Phone,
    label: "Direct Lines",
    content: (
      <div className="space-y-3">
        <a
          href="tel:+919701401654"
          data-testid="link-phone"
          className="block text-accent font-display font-semibold text-xl hover:brightness-110 transition-all"
        >
          +91 9701401654
        </a>
        <a
          href="https://wa.me/919701401654"
          target="_blank"
          rel="noopener noreferrer"
          data-testid="link-whatsapp-phone"
          className="inline-flex items-center gap-2 text-sm text-green-600 hover:text-green-700 transition-colors font-medium"
        >
          <SiWhatsapp size={15} />
          Chat on WhatsApp
        </a>
      </div>
    ),
  },
  {
    icon: Mail,
    label: "Email Us",
    content: (
      <div className="space-y-2">
        <a href="mailto:vijay@sevenhillslogistics.in" data-testid="link-email-vijay" className="block text-accent text-sm font-medium hover:brightness-110 transition-all">
          vijay@sevenhillslogistics.in
        </a>
        <a href="mailto:vamsi@sevenhillslogistics.in" data-testid="link-email-vamsi" className="block text-accent text-sm font-medium hover:brightness-110 transition-all">
          vamsi@sevenhillslogistics.in
        </a>
      </div>
    ),
  },
  {
    icon: Clock,
    label: "Operational Hours",
    content: (
      <div>
        <p className="text-muted-foreground text-sm font-medium">Monday – Saturday</p>
        <p className="font-display text-xl font-semibold text-foreground mt-1">9:00 AM – 6:00 PM IST</p>
        <p className="text-muted-foreground text-xs mt-1">Sunday: Closed</p>
      </div>
    ),
  },
];

export default function Contact() {
  return (
    <div className="min-h-screen bg-background pt-[68px] pb-20">
      {/* Page Header */}
      <div className="bg-gradient-hero py-16 border-b border-border">
        <div className="container-x text-center">
          <Eyebrow>Reach Out</Eyebrow>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-4 tracking-tight">
            Get In Touch
          </h1>
          <p className="text-muted-foreground text-lg max-w-sm mx-auto">
            Direct lines. No forms. No friction.
          </p>
        </div>
      </div>

      <div className="container-x py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {contactBlocks.map((block, i) => (
            <div
              key={i}
              className="group bg-card border border-border rounded-2xl p-8 hover:border-accent/50 shadow-card hover:shadow-elevated transition-all duration-300"
              data-testid={`card-contact-${i}`}
            >
              <div className="flex items-start gap-5">
                <div className="w-11 h-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-200">
                  <block.icon size={19} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted-foreground mb-3">
                    {block.label}
                  </p>
                  {block.content}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <div className="max-w-4xl mx-auto mt-8">
          <div className="bg-gradient-brand rounded-2xl p-8 text-center">
            <h3 className="font-display text-xl font-semibold text-white mb-2">
              Ready to Partner with Seven Hills?
            </h3>
            <p className="text-blue-200 text-sm mb-6 max-w-md mx-auto">
              Send us a WhatsApp message and we'll respond within 2 hours with a personalised logistics plan for your business.
            </p>
            <a
              href="https://wa.me/919701401654"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="button-whatsapp-cta"
              className="inline-flex items-center gap-3 bg-white hover:bg-surface text-primary font-display font-semibold px-8 py-3.5 rounded-md text-base transition-all shadow-elevated hover:scale-105 active:scale-100"
            >
              <SiWhatsapp size={20} className="text-green-600" />
              Chat on WhatsApp Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
