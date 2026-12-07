"use client";

import { Navbar } from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLabUI } from "@/components/providers/LabUIProvider";
import { FAQ_ITEMS } from "@/data/kinetixData";

export default function FaqPage() {
  const { openTrial } = useLabUI();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-24 space-y-16">
      <div className="relative rounded-3xl border border-white/15 bg-[#120A07] p-5 sm:p-8 lg:p-10 overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full opacity-60 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, #C24512 0%, #7A2B0C 45%, transparent 75%)",
          }}
        />
        <Navbar />

        <div className="relative z-10 mt-12 max-w-3xl space-y-4">
          <Badge variant="default">FREQUENTLY ASKED QUESTIONS</Badge>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Memberships, Trials &amp; Recovery Access
          </h1>
          <p className="text-base sm:text-lg text-[#B8AEA8] leading-relaxed">
            Everything you need to know about joining KINETIX LAB, pausing plans, booking 1-on-1 coaching, and accessing the sauna &amp; cold plunge suite.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl space-y-4">
        <Accordion type="single" collapsible defaultValue="faq-0" className="space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => (
            <AccordionItem key={item.q} value={`faq-${idx}`}>
              <AccordionTrigger>
                <span className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pr-4">
                  <span className="font-mono-metric text-[11px] uppercase tracking-wider text-[#FF441A] shrink-0">
                    {item.category}
                  </span>
                  <span>{item.q}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="liquid-glass rounded-3xl p-7 mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-white">
              Still want to tour the floor first?
            </h2>
            <p className="text-sm text-[#B8AEA8] mt-1">
              Claim a complimentary 1-day Lab Pass and test every zone yourself.
            </p>
          </div>
          <Button type="button" size="lg" onClick={() => openTrial()}>
            Book Free Trial »
          </Button>
        </div>
      </div>
    </div>
  );
}
