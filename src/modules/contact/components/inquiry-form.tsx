"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Textarea } from "@/shared/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/shared/ui/radio-group";
import { ArrowUpRight } from "@/shared/components/icons";

const budgets = ["Less than $5k", "$5k - $10k", "$10k - $20k", "$20k - $50k", "More than $50k"];
const codes = ["+880", "+1", "+44", "+61", "+91", "+971", "+966", "+49"];

const lab = "mt-6 block text-[15px] font-semibold text-ink";
const field = "border-[#0e0e0d33] text-ink placeholder:text-[#7b867f] focus-visible:border-[#1a9d56] focus-visible:shadow-[0_2px_0_#1a9d56]";
const err = "mt-1.5 min-h-0 text-sm text-[#b3261e]";

type Errors = Partial<Record<"name" | "email" | "details" | "site", string>>;

/** Project-inquiry form (ZeeTech-style fields). Validates in the browser and confirms on screen. */
export function InquiryForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [budget, setBudget] = useState(budgets[1]);
  const ok = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sent) ok.current?.focus();
  }, [sent]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    const d = new FormData(f);
    const site = String(d.get("site") ?? "").trim();
    const next: Errors = {};
    if (site && !/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/.test(site)) next.site = "Please enter a valid website, e.g. yourcompany.com.";
    if (String(d.get("name") ?? "").trim().length <= 1) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(String(d.get("email") ?? ""))) next.email = "Please enter a valid email address.";
    if (String(d.get("details") ?? "").trim().length <= 5) next.details = "Please tell me a little about your project.";
    setErrors(next);
    const first = next.site ? "ix-site" : next.name ? "ix-name" : next.email ? "ix-email" : next.details ? "ix-details" : null;
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <div ref={ok} id="ok" role="status" tabIndex={-1} className="inquiry-success">
        <span className="inquiry-check" aria-hidden="true">
          <Check size={30} strokeWidth={2.4} />
        </span>
        <h3>Thank you — your inquiry was received.</h3>
        <p>Expect a reply within 24 hours. Until then, feel free to send any files or links by email.</p>
        <Button type="button" variant="dark" onClick={() => { setSent(false); setBudget(budgets[1]); }}>
          Send another inquiry
        </Button>
      </div>
    );
  }

  return (
    <form id="cf" noValidate aria-label="Project inquiry" onSubmit={onSubmit}>
      <Label htmlFor="ix-site" className={lab}>
        Company website <span className="font-normal text-muted">(optional)</span>
      </Label>
      <Input id="ix-site" name="site" type="text" inputMode="url" autoComplete="url" placeholder="https://yourcompany.com" aria-describedby="ix-site-e" aria-invalid={!!errors.site} className={field} />
      <p id="ix-site-e" role="alert" className={err}>{errors.site}</p>

      <div className="inquiry-row">
        <div>
          <Label htmlFor="ix-name" className={lab}>Full name *</Label>
          <Input id="ix-name" name="name" type="text" autoComplete="name" placeholder="e.g. Alex Morgan" required aria-describedby="ix-name-e" aria-invalid={!!errors.name} className={field} />
          <p id="ix-name-e" role="alert" className={err}>{errors.name}</p>
        </div>
        <div>
          <Label htmlFor="ix-email" className={lab}>Email *</Label>
          <Input id="ix-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required aria-describedby="ix-email-e" aria-invalid={!!errors.email} className={field} />
          <p id="ix-email-e" role="alert" className={err}>{errors.email}</p>
        </div>
      </div>

      <Label htmlFor="ix-phone" className={lab}>WhatsApp number</Label>
      <div className="inquiry-phone">
        <select name="cc" aria-label="Country code" defaultValue="+880" className="inquiry-select">
          {codes.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <Input id="ix-phone" name="phone" type="tel" autoComplete="tel-national" placeholder="1XXX XXXXXX" className={field} />
      </div>

      <fieldset className="m-0 border-0 p-0">
        <legend className={lab}>Project budget</legend>
        <RadioGroup name="budget" value={budget} onValueChange={setBudget} className="mb-1 mt-3 flex flex-wrap gap-2.5">
          {budgets.map((b) => (
            <label key={b} className="block cursor-pointer text-[15px] font-medium text-ink">
              <RadioGroupItem value={b} />
              <span className="inline-flex min-h-11 items-center rounded-lg border-[1.5px] border-[#0e0e0d33] px-3.5 py-2 transition-all duration-300 hover:border-[#1a9d56] peer-focus-visible:shadow-[0_0_0_3px_#fff,0_0_0_6px_#063b26] peer-data-[state=checked]:border-[#1a9d56] peer-data-[state=checked]:bg-accent peer-data-[state=checked]:text-ink">
                {b}
              </span>
            </label>
          ))}
        </RadioGroup>
      </fieldset>

      <Label htmlFor="ix-details" className={lab}>Project details *</Label>
      <Textarea id="ix-details" name="details" rows={4} placeholder="What exists today, what is getting in the way, and what should change?" required aria-describedby="ix-details-e" aria-invalid={!!errors.details} className={field} />
      <p id="ix-details-e" role="alert" className={err}>{errors.details}</p>

      <Button type="submit" data-mag="" className="mt-8 w-full sm:w-auto">
        Send inquiry <ArrowUpRight />
      </Button>
      <p className="mt-4 text-sm text-muted">I reply within 24 hours and can sign an NDA on request.</p>
    </form>
  );
}
