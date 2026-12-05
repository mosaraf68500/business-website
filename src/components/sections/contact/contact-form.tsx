"use client";

import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { CircleCheck, Send } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";
import { siteSettings } from "@/config/site";
import { productLinks, serviceLinks } from "@/config/navigation";
import { isValidEmail } from "@/lib/validation";
import { cn } from "@/lib/utils";

interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  contactVia: "whatsapp" | "email" | "call";
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMPTY_FORM: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  service: "",
  budget: "",
  contactVia: "whatsapp",
  message: "",
};

const BUDGETS = ["Under ৳10,000", "৳10,000 – ৳30,000", "৳30,000 – ৳75,000", "৳75,000 – ৳1,50,000", "৳1,50,000+", "Not sure yet"];

const CONTACT_OPTIONS: { value: ContactFormValues["contactVia"]; label: string }[] = [
  { value: "whatsapp", label: "WhatsApp" },
  { value: "email", label: "Email" },
  { value: "call", label: "Phone call" },
];

const SELECT_CLASS =
  "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base md:text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

/** Mirrors the original zod schema (same rules and messages). */
function validate(values: ContactFormValues): ContactFormErrors {
  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const message = values.message.trim();
  const errors: ContactFormErrors = {};

  if (!name) errors.name = "Name is required";
  else if (name.length > 100) errors.name = "Name must be under 100 characters";

  if (!isValidEmail(email)) errors.email = "Please enter a valid email";
  else if (email.length > 255) errors.email = "Email must be under 255 characters";

  if (phone.length > 20) errors.phone = "Phone must be under 20 characters";
  else if (values.contactVia !== "email" && !phone) errors.phone = "Add a number so we can reach you on WhatsApp / phone";

  if (!values.service) errors.service = "Please choose what you need";

  if (message.length < 10) errors.message = "Message must be at least 10 characters";
  else if (message.length > 2000) errors.message = "Message must be under 2000 characters";

  return errors;
}

interface FieldProps {
  id: keyof ContactFormValues;
  label: string;
  error?: string;
  children: ReactNode;
}

function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

/** "Send Us a Message" form with inline validation and a thank-you state. */
export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const key = name as keyof ContactFormValues;
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    // TODO(backend): POST the trimmed values to the contact submissions endpoint
    // (name, email, phone|null, service, budget, contactVia, message)
    // and show an error toast ("Something went wrong. Please try again.") on failure.
    await Promise.resolve();
    setSubmitted(true);
  };

  const fieldProps = (id: Exclude<keyof ContactFormValues, "contactVia">) => ({
    id,
    name: id,
    value: values[id],
    onChange: handleChange,
    "aria-invalid": Boolean(errors[id]) || undefined,
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
    className: cn(errors[id] && "border-destructive"),
  });

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-2xl border border-border bg-card p-10 sm:p-14 text-center"
      >
        <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
          <CircleCheck className="text-accent" size={32} />
        </div>
        <h3 className="font-heading text-2xl font-bold mb-3">Thank You!</h3>
        <p className="text-muted-foreground mb-6">
          Your message has been received. Our team will get back to you within 24 hours.
        </p>
        <Button
          variant="outline"
          onClick={() => {
            setSubmitted(false);
            setValues(EMPTY_FORM);
          }}
        >
          Send Another Message
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-2">Tell Us About Your Project</h2>
      <p className="text-muted-foreground mb-6">We reply within 24 hours with a plan and a price.</p>

      <a
        href={siteSettings.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 rounded-xl border border-[#25D366]/30 bg-[#25D366]/10 p-4 mb-8 hover:bg-[#25D366]/15 transition-colors"
      >
        <span className="w-11 h-11 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
          <WhatsAppIcon size={22} />
        </span>
        <span className="min-w-0">
          <span className="block font-semibold">In a hurry? Chat on WhatsApp</span>
          <span className="block text-sm text-muted-foreground">{siteSettings.whatsappNumber} · usually replies within minutes</span>
        </span>
      </a>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
          <Field id="name" label="Full Name *" error={errors.name}>
            <Input placeholder="John Doe" {...fieldProps("name")} />
          </Field>
          <Field id="email" label="Email Address *" error={errors.email}>
            <Input type="email" placeholder="john@example.com" {...fieldProps("email")} />
          </Field>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <Field id="phone" label="Phone / WhatsApp" error={errors.phone}>
            <Input type="tel" placeholder="+880 1XXX-XXXXXX" {...fieldProps("phone")} />
          </Field>
          <Field id="service" label="What do you need? *" error={errors.service}>
            <select {...fieldProps("service")} className={cn(SELECT_CLASS, errors.service && "border-destructive")}>
              <option value="" disabled>
                Choose a product or service
              </option>
              <optgroup label="Products">
                {productLinks.map((p) => (
                  <option key={p.href}>{p.title}</option>
                ))}
              </optgroup>
              <optgroup label="Services">
                {serviceLinks.map((s) => (
                  <option key={s.href}>{s.title}</option>
                ))}
              </optgroup>
              <option>Something else</option>
            </select>
          </Field>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <Field id="budget" label="Estimated Budget">
            <select {...fieldProps("budget")} className={SELECT_CLASS}>
              <option value="">Select a range (optional)</option>
              {BUDGETS.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </Field>
          <fieldset className="space-y-2">
            <legend className="text-sm font-medium leading-none mb-2">Preferred contact</legend>
            <div className="flex gap-2">
              {CONTACT_OPTIONS.map((o) => (
                <label
                  key={o.value}
                  className={cn(
                    "flex-1 h-10 rounded-md border text-sm font-medium flex items-center justify-center cursor-pointer transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                    values.contactVia === o.value
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-input hover:border-accent/50",
                  )}
                >
                  <input
                    type="radio"
                    name="contactVia"
                    value={o.value}
                    checked={values.contactVia === o.value}
                    onChange={() => setValues((prev) => ({ ...prev, contactVia: o.value }))}
                    className="sr-only"
                  />
                  {o.label}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <Field id="message" label="Your Message *" error={errors.message}>
          <Textarea
            placeholder="What are you building? Any reference sites, features or deadline?"
            rows={5}
            {...fieldProps("message")}
          />
        </Field>

        <Button
          type="submit"
          size="lg"
          className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-xl shadow-accent/25 w-full sm:w-auto px-10"
        >
          Send Message
          <Send className="ml-2" size={18} />
        </Button>
      </form>
    </motion.div>
  );
}
