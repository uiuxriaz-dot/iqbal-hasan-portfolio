"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionPref } from "@/modules/motion/motion-preference";
import { Search, LayoutTemplate, MousePointer2, Check, FileText, MessageSquare } from "lucide-react";
import { processSteps } from "@/modules/process/data/steps";
import { Heading } from "@/shared/components/heading";
import { Section } from "@/shared/components/section";
import { Tag } from "@/shared/components/tag";
function ProcessVisual({step}:{step:number}){return <div className={`process-visual process-visual-${step}`} aria-hidden="true">{step===0?<div className="brief-paper"><FileText size={23}/><b>Your next big idea</b><i/><i/><span><Search size={13}/> Start with the why</span></div>:step===1?<div className="wireframe-board"><div className="wireframe-nav"/><div className="wireframe-split"><span/><span/></div><i/><i/><div className="wireframe-label"><LayoutTemplate size={13}/> A clear foundation</div></div>:step===2?<div className="design-board"><span className="design-color"/><b>Made for your users.</b><div className="design-chips"><i/><i/><i/></div><span className="design-selection"><MousePointer2 size={17}/> Iqbal</span></div>:<div className="handoff-board"><span className="handoff-icon"><Check size={27}/></span><b>Ready for your team</b><span><MessageSquare size={13}/> Reviewed together</span><div><i/><i/><i/></div></div>}</div>}

gsap.registerPlugin(ScrollTrigger);

/** Four sticky cards that stack on top of each other as you scroll; the buried ones scale back and fade. */
export function ProcessSection({ id, pal }: { id: string; pal: "light" | "soft" }) {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el || motionPref.get()) return;
    const ctx = gsap.context(() => {
      const inner = gsap.utils.toArray<HTMLElement>(".process-stack-inner", el);
      inner.forEach((card, i) => {
        const next = inner[i + 1];
        if (!next) return;
        gsap.to(card, { scale: 0.92, opacity: 0.5, ease: "none", scrollTrigger: { trigger: next.parentElement, start: "top 82%", end: "top 26%", scrub: true } });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <Section pal={pal} aria-labelledby={id} className="process-section">
      <div className="process-heading">
        <div>
          <Tag>How I work</Tag>
          <Heading id={id} lines={["From the first idea", "to the final detail."]} />
        </div>
        <p className="section-intro">A thoughtful process with clear checkpoints. You stay involved, and every stage moves the design forward.</p>
      </div>
      <ol ref={list} className="process-stack">
        {processSteps.map((s, i) => (
          <li key={s.title} className="process-stack-card" style={{ top: `calc(104px + ${i * 20}px)` }}>
            <div className="process-stack-inner" data-spot="">
              <div className="process-stack-copy">
                <span className="process-big-number" aria-hidden="true">
                  0{i + 1}
                </span>
                <div className="process-step">
                  <span>0{i + 1}</span>
                  <span>{s.label}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <ul>
                  {s.items.map((x) => (
                    <li key={x}>
                      <Check size={14} />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="process-stack-visual">
                <ProcessVisual step={i} />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
