import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { services } from "@/data/site";

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const empty = { name: "", email: "", type: "", message: "" };

const ContactSection = () => {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const thanksRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const focusAfterRender = useRef<"thanks" | "name" | null>(null);

  useEffect(() => {
    if (focusAfterRender.current === "thanks") thanksRef.current?.focus();
    if (focusAfterRender.current === "name") nameRef.current?.focus();
    focusAfterRender.current = null;
  }, [sent]);

  const validate = (): Errors => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!form.email.trim()) e.email = "Please enter your email address.";
    else if (!EMAIL.test(form.email.trim())) e.email = "This email address looks incomplete. Check for a typo.";
    if (form.message.trim().length < 10) e.message = "Tell me a little about the space (at least 10 characters).";
    return e;
  };

  const update =
    (field: keyof typeof form) =>
    (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((f) => ({ ...f, [field]: ev.target.value }));
      if (field in errors) setErrors((e) => ({ ...e, [field]: undefined }));
    };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const first = (["name", "email", "message"] as Field[]).find((f) => e[f]);
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    focusAfterRender.current = "thanks";
    setSent(true);
  };

  const reset = () => {
    setForm(empty);
    focusAfterRender.current = "name";
    setSent(false);
  };

  const describe = (f: Field) => (errors[f] ? `${f}-error` : undefined);

  return (
    <section id="contact" className="section border-t border-border" aria-labelledby="contact-title">
      <div className="container grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-24">
        <div>
          <h2 id="contact-title" className="section-title">
            Book a shoot
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground md:text-lg">
            Tell me about the space and when you'd like it photographed. I'll reply with availability
            and a quote.
          </p>
        </div>

        {sent ? (
          <div ref={thanksRef} tabIndex={-1} className="self-start border border-border bg-secondary p-8 focus:outline-none md:p-10">
            <Check className="text-accent" size={28} strokeWidth={1.5} aria-hidden="true" />
            <p className="mt-4 font-display text-3xl">Thank you, {form.name.trim().split(" ")[0]}</p>
            <p className="mt-2 text-muted-foreground">
              Your request has been received. I'll reply to {form.email.trim()} shortly.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">This is a portfolio demo, so nothing was actually sent.</p>
            <button type="button" onClick={reset} className="btn mt-6 border border-foreground/40 hover:bg-foreground/5">
              Send another request
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="field-label">Name</label>
                <input ref={nameRef} id="name" type="text" autoComplete="name" value={form.name} onChange={update("name")}
                  aria-invalid={!!errors.name} aria-describedby={describe("name")} className="field" />
                {errors.name && <p id="name-error" className="field-error">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="field-label">Email</label>
                <input id="email" type="email" autoComplete="email" inputMode="email" value={form.email} onChange={update("email")}
                  aria-invalid={!!errors.email} aria-describedby={describe("email")} className="field" />
                {errors.email && <p id="email-error" className="field-error">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="type" className="field-label">
                Type of shoot <span className="font-normal text-muted-foreground">(optional)</span>
              </label>
              <div className="relative">
                <select id="type" value={form.type} onChange={update("type")} className="field appearance-none pr-12">
                  <option value="">Not sure yet</option>
                  {services.map((s) => (
                    <option key={s.title} value={s.title}>{s.title}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} aria-hidden="true" />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="field-label">About the space</label>
              <textarea id="message" rows={5} value={form.message} onChange={update("message")}
                placeholder="Location, size, preferred dates and what the photos are for."
                aria-invalid={!!errors.message} aria-describedby={describe("message")} className="field resize-y" />
              {errors.message && <p id="message-error" className="field-error">{errors.message}</p>}
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button type="submit" className="btn-dark">Request availability</button>
              <p className="text-sm text-muted-foreground">Portfolio demo: requests are not sent.</p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

export default ContactSection;
