import Link from "next/link";
import { Check, MessageCircle, FileText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { waLink } from "@/lib/constants";
import { PLANS, type Segment } from "@/lib/plans";

export function Pricing({ segment }: { segment: Segment }) {
  const plans = PLANS[segment];

  return (
    <section id="pricing" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 scroll-mt-32">
      <div className="text-center mb-12 md:mb-20 flex flex-col items-center">
        <span className="inline-block font-sans text-xs font-bold tracking-[0.1em] uppercase text-primary mb-4">
          Harga
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-medium leading-[1.1] tracking-tight text-foreground">
          Pilih Paket yang Tepat untuk Anda
        </h2>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mx-auto max-w-5xl">
        {plans.map((plan) => (
          <Card
            key={plan.id}
            className="relative rounded-3xl sm:rounded-[32px] squircle overflow-hidden transition-all duration-300 bg-card border-border/40 shadow-[0_4px_20px_rgba(17,17,17,0.02)]"
          >

            <CardContent className="p-6 md:p-10">
              <div className="mb-8 border-b border-current/10 pb-8">
                <h3 className="font-sans text-sm font-bold uppercase tracking-wider mb-4 opacity-80">
                  {plan.name}
                </h3>
                <div className="flex flex-wrap items-baseline gap-1 mb-4">
                  {plan.price.startsWith("Mulai dari ") && (
                    <span className="basis-full font-sans text-sm opacity-60 font-medium">Mulai dari</span>
                  )}
                  <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium whitespace-nowrap">
                    {plan.price.replace("Mulai dari ", "")}
                  </span>
                  <span className="font-sans text-sm opacity-60 font-medium">
                    {plan.period}
                  </span>
                </div>
                <p className="font-sans text-sm leading-relaxed opacity-70">
                  {plan.description}
                </p>
              </div>

              <ul className="flex flex-col gap-4 mb-10">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center bg-primary/10 text-primary">
                      <Check className="w-3 h-3" strokeWidth={3} />
                    </div>
                    <span className="font-sans text-sm font-medium opacity-80">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-3">
                <a
                  href={waLink(plan.waText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full h-14 md:h-12 uppercase text-xs font-bold tracking-[0.1em] transition-colors bg-brand text-primary-foreground hover:bg-brand/90"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
                <Link
                  href={`/brief?segmen=${segment}&paket=${plan.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full h-14 md:h-12 uppercase text-xs font-bold tracking-[0.1em] transition-colors border border-foreground/20 hover:bg-foreground/5"
                >
                  <FileText className="w-4 h-4" />
                  Isi Brief
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
