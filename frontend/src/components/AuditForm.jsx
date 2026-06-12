import React, { useMemo, useState } from "react";
import axios from "axios";
import { ArrowLeft, ArrowRight, Check, Loader2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { buildWhatsAppLink } from "@/lib/contact";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const BUSINESS_TYPES = [
  { value: "cafe_restaurant", label: "Cafe / Restaurant" },
  { value: "clinic_dental", label: "Clinic / Dental" },
  { value: "gym_fitness", label: "Gym / Fitness" },
  { value: "salon_beauty", label: "Salon / Beauty" },
  { value: "retail", label: "Retail" },
  { value: "trades_services", label: "Trades / Services" },
  { value: "other", label: "Other" },
];
const GOALS = [
  { value: "walk_ins", label: "More walk-ins" },
  { value: "bookings_reservations", label: "More bookings / reservations" },
  { value: "online_orders", label: "More online orders" },
  { value: "enquiries", label: "More enquiries" },
  { value: "repeat_customers", label: "More repeat customers" },
];
const WEBSITE = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "sort_of", label: "Sort of" },
];
const CONTACT_METHODS = [
  { value: "phone", label: "Phone" },
  { value: "email", label: "Email" },
  { value: "whatsapp", label: "WhatsApp" },
];

const STEPS_TOTAL = 5;

export const AuditForm = () => {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    business_type: "",
    goal: "",
    has_website: "",
    full_name: "",
    business_name: "",
    suburb: "",
    contact_method: "email",
    contact_value: "",
  });

  const set = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const stepValid = useMemo(() => {
    switch (step) {
      case 0: return !!form.business_type;
      case 1: return !!form.goal;
      case 2: return !!form.has_website;
      case 3: return form.full_name.trim().length > 0 && form.business_name.trim().length > 0 && form.suburb.trim().length > 0;
      case 4: return !!form.contact_method && form.contact_value.trim().length >= 3;
      default: return false;
    }
  }, [step, form]);

  const next = () => setStep((s) => Math.min(s + 1, STEPS_TOTAL - 1));
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const submit = async () => {
    if (!stepValid || submitting) return;
    setSubmitting(true);
    try {
      await axios.post(`${API}/audit-submissions`, form);
      setDone(true);
      toast.success("Got it — your free audit is on the way.");
    } catch (e) {
      toast.error("Couldn't send that just now. Please try again or message us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div data-testid="audit-form-success" className="mx-auto max-w-xl bg-paper border border-sand rounded-3xl p-10 md:p-12 text-center">
        <div className="mx-auto mb-6 w-16 h-16 rounded-full bg-success/15 text-success inline-flex items-center justify-center animate-fade-up">
          <Check size={28} strokeWidth={2} />
        </div>
        <h3 className="font-display text-3xl md:text-4xl text-ink leading-snug">
          Got it <span aria-hidden>👋</span> Your free audit is on the way.
        </h3>
        <p className="mt-4 text-ink/75 leading-relaxed">
          We&rsquo;ll be in touch within one business day. In the meantime, feel free to send us a quick note on WhatsApp — we&rsquo;ll see it first.
        </p>
        <a
          href={buildWhatsAppLink("Hi — I just booked a free Growth Audit. Looking forward to it.")}
          target="_blank" rel="noopener noreferrer"
          data-testid="audit-success-whatsapp"
          className="btn-gold mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
        >
          <MessageCircle size={16} /> Message us on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <div data-testid="audit-form" className="mx-auto max-w-xl bg-paper border border-sand rounded-3xl p-7 md:p-10 shadow-[0_30px_60px_-30px_rgba(20,63,49,0.25)]">
      {/* Progress */}
      <div className="flex items-center gap-2 mb-7" aria-label="Form progress">
        {Array.from({ length: STEPS_TOTAL }).map((_, i) => (
          <span
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors ${i <= step ? "bg-swan-gold" : "bg-sand"}`}
          />
        ))}
      </div>

      <p className="eyebrow text-emerald mb-3">Step {step + 1} of {STEPS_TOTAL}</p>

      {step === 0 && (
        <div data-testid="form-step-0">
          <h3 className="font-display text-2xl md:text-3xl text-ink leading-snug">What type of business do you run?</h3>
          <div className="mt-6">
            <Label htmlFor="business_type" className="sr-only">Business type</Label>
            <Select value={form.business_type} onValueChange={(v) => set("business_type", v)}>
              <SelectTrigger data-testid="select-business-type" className="h-12 bg-bone border-sand">
                <SelectValue placeholder="Choose your business type" />
              </SelectTrigger>
              <SelectContent>
                {BUSINESS_TYPES.map((b) => (
                  <SelectItem key={b.value} value={b.value} data-testid={`option-business-${b.value}`}>{b.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      )}

      {step === 1 && (
        <div data-testid="form-step-1">
          <h3 className="font-display text-2xl md:text-3xl text-ink leading-snug">What&rsquo;s your #1 goal right now?</h3>
          <RadioGroup
            value={form.goal}
            onValueChange={(v) => set("goal", v)}
            className="mt-6 grid gap-3"
          >
            {GOALS.map((g) => (
              <Label
                key={g.value}
                htmlFor={`goal-${g.value}`}
                data-testid={`goal-${g.value}`}
                className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 cursor-pointer transition-colors ${
                  form.goal === g.value ? "border-swan-gold bg-swan-gold/10" : "border-sand bg-bone hover:border-emerald/50"
                }`}
              >
                <span className="text-ink">{g.label}</span>
                <RadioGroupItem id={`goal-${g.value}`} value={g.value} />
              </Label>
            ))}
          </RadioGroup>
        </div>
      )}

      {step === 2 && (
        <div data-testid="form-step-2">
          <h3 className="font-display text-2xl md:text-3xl text-ink leading-snug">Do you have a website today?</h3>
          <RadioGroup value={form.has_website} onValueChange={(v) => set("has_website", v)} className="mt-6 grid grid-cols-3 gap-3">
            {WEBSITE.map((w) => (
              <Label
                key={w.value}
                htmlFor={`website-${w.value}`}
                data-testid={`website-${w.value}`}
                className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3.5 cursor-pointer transition-colors ${
                  form.has_website === w.value ? "border-swan-gold bg-swan-gold/10" : "border-sand bg-bone hover:border-emerald/50"
                }`}
              >
                <RadioGroupItem id={`website-${w.value}`} value={w.value} className="sr-only" />
                <span className="text-ink">{w.label}</span>
              </Label>
            ))}
          </RadioGroup>
        </div>
      )}

      {step === 3 && (
        <div data-testid="form-step-3">
          <h3 className="font-display text-2xl md:text-3xl text-ink leading-snug">Tell us about you.</h3>
          <div className="mt-6 grid gap-4">
            <div className="field-ok" data-valid={!!form.full_name.trim()}>
              <Label htmlFor="full_name" className="text-stone text-xs uppercase tracking-wider">Your name</Label>
              <Input
                id="full_name" data-testid="input-full-name"
                value={form.full_name} onChange={(e) => set("full_name", e.target.value)}
                className="h-12 bg-bone border-sand mt-1.5" placeholder="Jane Smith"
              />
            </div>
            <div className="field-ok" data-valid={!!form.business_name.trim()}>
              <Label htmlFor="business_name" className="text-stone text-xs uppercase tracking-wider">Business name</Label>
              <Input
                id="business_name" data-testid="input-business-name"
                value={form.business_name} onChange={(e) => set("business_name", e.target.value)}
                className="h-12 bg-bone border-sand mt-1.5" placeholder="Smith & Co."
              />
            </div>
            <div className="field-ok" data-valid={!!form.suburb.trim()}>
              <Label htmlFor="suburb" className="text-stone text-xs uppercase tracking-wider">Suburb</Label>
              <Input
                id="suburb" data-testid="input-suburb"
                value={form.suburb} onChange={(e) => set("suburb", e.target.value)}
                className="h-12 bg-bone border-sand mt-1.5" placeholder="Bondi, Sydney"
              />
            </div>
          </div>
        </div>
      )}

      {step === 4 && (
        <div data-testid="form-step-4">
          <h3 className="font-display text-2xl md:text-3xl text-ink leading-snug">Best way to reach you?</h3>
          <RadioGroup value={form.contact_method} onValueChange={(v) => set("contact_method", v)} className="mt-6 grid grid-cols-3 gap-3">
            {CONTACT_METHODS.map((c) => (
              <Label
                key={c.value}
                htmlFor={`contact-${c.value}`}
                data-testid={`contact-method-${c.value}`}
                className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 cursor-pointer transition-colors ${
                  form.contact_method === c.value ? "border-swan-gold bg-swan-gold/10" : "border-sand bg-bone hover:border-emerald/50"
                }`}
              >
                <RadioGroupItem id={`contact-${c.value}`} value={c.value} className="sr-only" />
                <span className="text-ink text-sm">{c.label}</span>
              </Label>
            ))}
          </RadioGroup>
          <div className="mt-5 field-ok" data-valid={form.contact_value.trim().length >= 3}>
            <Label htmlFor="contact_value" className="text-stone text-xs uppercase tracking-wider">
              {form.contact_method === "email" ? "Email address" : form.contact_method === "phone" ? "Phone number" : "WhatsApp number"}
            </Label>
            <Input
              id="contact_value" data-testid="input-contact-value"
              value={form.contact_value} onChange={(e) => set("contact_value", e.target.value)}
              className="h-12 bg-bone border-sand mt-1.5"
              placeholder={form.contact_method === "email" ? "you@business.com" : "+61 4XX XXX XXX"}
            />
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="mt-9 flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={prev}
          disabled={step === 0}
          data-testid="form-back"
          className="text-ink/70 hover:text-ink"
        >
          <ArrowLeft size={16} className="mr-1.5" /> Back
        </Button>
        {step < STEPS_TOTAL - 1 ? (
          <button
            onClick={next}
            disabled={!stepValid}
            data-testid="form-next"
            className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Continue <ArrowRight size={16} />
          </button>
        ) : (
          <button
            onClick={submit}
            disabled={!stepValid || submitting}
            data-testid="form-submit"
            className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold disabled:opacity-60"
          >
            {submitting ? <><Loader2 size={16} className="animate-spin" /> Sending</> : <>Get My Free Growth Audit <ArrowRight size={16} /></>}
          </button>
        )}
      </div>

      <p className="mt-5 text-xs text-stone text-center">
        Free, no obligation. We&rsquo;ll reply within one business day.
      </p>
    </div>
  );
};

export default AuditForm;
