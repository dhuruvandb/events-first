"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import { event, sectors } from "@/app/event-content";
import { ArrowRightIcon, CheckIcon, ChevronDownIcon, MailIcon, PhoneIcon } from "@/app/ui-icons";

const REGISTRATION_ENDPOINT = process.env.NEXT_PUBLIC_INVITATION_ENDPOINT;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FREE_MAIL_PATTERN =
  /@(gmail|googlemail|outlook|hotmail|live|yahoo|icloud|aol|protonmail|proton|gmx|mail)\./i;

type FormValues = {
  fullName: string;
  jobTitle: string;
  organization: string;
  sector: string;
  email: string;
  phone: string;
  website: string;
};

type FieldName = Exclude<keyof FormValues, "website">;
type FieldErrors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting" | "success" | "fallback" | "error";

const EMPTY_VALUES: FormValues = {
  fullName: "",
  jobTitle: "",
  organization: "",
  sector: "",
  email: "",
  phone: "",
  website: "",
};

const inputClasses =
  "h-12 w-full rounded-lg border border-mist bg-paper px-3.5 text-base text-graphite transition-colors placeholder:text-muted/60 hover:border-muted/40 focus:border-accent";
const labelClasses =
  "mb-2 block text-[0.65rem] font-medium tracking-[0.16em] text-muted uppercase";
const errorClasses = "mt-1.5 text-xs text-[#b3243b]";

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  if (!values.jobTitle.trim()) {
    errors.jobTitle = "Please enter your job title.";
  }

  if (!values.organization.trim()) {
    errors.organization = "Please enter your organisation.";
  }

  if (!values.sector) {
    errors.sector = "Please select your sector.";
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid work email address.";
  }

  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 7) {
    errors.phone = "Please enter a phone number we can reach you on.";
  }

  return errors;
}

export function InvitationForm() {
  const formId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  const fieldId = (name: string) => `${formId}-${name}`;

  const update = (name: keyof FormValues, value: string) => {
    setValues((current) => {
      const next: FormValues = { ...current };
      next[name] = value;
      return next;
    });

    if (name === "website") return;

    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  };

  const reset = () => {
    setValues(EMPTY_VALUES);
    setErrors({});
    setStatus("idle");
  };

  const handleSubmit = async (submitEvent: FormEvent<HTMLFormElement>) => {
    submitEvent.preventDefault();

    if (values.website) return;

    const validationErrors = validate(values);
    setErrors(validationErrors);

    const firstInvalid = Object.keys(validationErrors)[0] as FieldName | undefined;
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    if (!REGISTRATION_ENDPOINT) {
      setStatus("fallback");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(REGISTRATION_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source: "cgf-uae-landing" }),
      });

      if (!response.ok) {
        throw new Error(`Invitation request failed with status ${response.status}`);
      }

      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const mailtoHref = (() => {
    const subject = encodeURIComponent(`Invitation request — ${event.name}`);
    const body = encodeURIComponent(
      [
        `Full name: ${values.fullName}`,
        `Job title: ${values.jobTitle}`,
        `Organisation: ${values.organization}`,
        `Sector: ${values.sector}`,
        `Work email: ${values.email}`,
        `Phone: ${values.phone}`,
        "",
        `I would like to request an invitation to ${event.name} (${event.date}, ${event.location}).`,
      ].join("\n"),
    );

    return `mailto:${event.contact.email}?subject=${subject}&body=${body}`;
  })();

  if (status === "success") {
    return (
      <StatusPanel
        icon={<CheckIcon className="size-5" />}
        eyebrow="Request received"
        title="Thank you — your request is with our team."
        body="We review every request personally and will confirm your place by email."
      >
        <p className="text-sm text-muted">
          For anything urgent, contact {event.contact.name} on{" "}
          <a className="font-medium text-accent underline-offset-4 hover:underline" href={`mailto:${event.contact.email}`}>
            {event.contact.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-midnight underline-offset-4 hover:underline"
        >
          Submit another request
        </button>
      </StatusPanel>
    );
  }

  if (status === "fallback" || status === "error") {
    const isError = status === "error";

    return (
      <StatusPanel
        icon={<MailIcon className="size-5" />}
        eyebrow={isError ? "Something went wrong" : "Registration opens shortly"}
        title={
          isError
            ? "We could not send your request."
            : "Send your details directly to the event team."
        }
        body={
          isError
            ? "Your details have not been sent. Email the event team directly — everything you entered is pre-filled in the message."
            : "The online registration link is being finalised. Email the event team directly — everything you entered is pre-filled in the message."
        }
      >
        <div className="mt-6 flex flex-col gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-[#7220c4]"
          >
            <MailIcon className="size-4" />
            Email {event.contact.name}
          </a>
          <a
            href={`tel:${event.contact.phoneHref}`}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-mist px-6 py-3.5 text-sm font-medium text-graphite transition-colors hover:border-midnight"
          >
            <PhoneIcon className="size-4" />
            Call {event.contact.phone}
          </a>
          <button
            type="button"
            onClick={reset}
            className="mt-1 text-sm font-medium text-muted underline-offset-4 hover:text-midnight hover:underline"
          >
            Back to the form
          </button>
        </div>
      </StatusPanel>
    );
  }

  const workEmailHint =
    values.email && EMAIL_PATTERN.test(values.email) && FREE_MAIL_PATTERN.test(values.email)
      ? "Tip: a work email helps us verify your eligibility for this executive forum."
      : undefined;

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={fieldId("fullName")} className={labelClasses}>
            Full name
          </label>
          <input
            id={fieldId("fullName")}
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={values.fullName}
            onChange={(changeEvent) => update("fullName", changeEvent.target.value)}
            aria-invalid={errors.fullName ? true : undefined}
            aria-describedby={errors.fullName ? fieldId("fullName-error") : undefined}
            className={`${inputClasses} ${errors.fullName ? "border-[#b3243b]" : ""}`}
          />
          {errors.fullName ? (
            <p id={fieldId("fullName-error")} className={errorClasses}>
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={fieldId("jobTitle")} className={labelClasses}>
            Job title
          </label>
          <input
            id={fieldId("jobTitle")}
            name="jobTitle"
            type="text"
            autoComplete="organization-title"
            placeholder="e.g. VP Capital Planning"
            value={values.jobTitle}
            onChange={(changeEvent) => update("jobTitle", changeEvent.target.value)}
            aria-invalid={errors.jobTitle ? true : undefined}
            aria-describedby={errors.jobTitle ? fieldId("jobTitle-error") : undefined}
            className={`${inputClasses} ${errors.jobTitle ? "border-[#b3243b]" : ""}`}
          />
          {errors.jobTitle ? (
            <p id={fieldId("jobTitle-error")} className={errorClasses}>
              {errors.jobTitle}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor={fieldId("organization")} className={labelClasses}>
          Organisation
        </label>
        <input
          id={fieldId("organization")}
          name="organization"
          type="text"
          autoComplete="organization"
          placeholder="Company or public sector body"
          value={values.organization}
          onChange={(changeEvent) => update("organization", changeEvent.target.value)}
          aria-invalid={errors.organization ? true : undefined}
          aria-describedby={errors.organization ? fieldId("organization-error") : undefined}
          className={`${inputClasses} ${errors.organization ? "border-[#b3243b]" : ""}`}
        />
        {errors.organization ? (
          <p id={fieldId("organization-error")} className={errorClasses}>
            {errors.organization}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor={fieldId("sector")} className={labelClasses}>
          Sector
        </label>
        <div className="relative">
          <select
            id={fieldId("sector")}
            name="sector"
            value={values.sector}
            onChange={(changeEvent) => update("sector", changeEvent.target.value)}
            aria-invalid={errors.sector ? true : undefined}
            aria-describedby={errors.sector ? fieldId("sector-error") : undefined}
            className={`${inputClasses} appearance-none pr-10 ${errors.sector ? "border-[#b3243b]" : ""}`}
          >
            <option value="">Select your sector</option>
            {sectors.map((sector) => (
              <option key={sector} value={sector}>
                {sector}
              </option>
            ))}
          </select>
          <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted" />
        </div>
        {errors.sector ? (
          <p id={fieldId("sector-error")} className={errorClasses}>
            {errors.sector}
          </p>
        ) : null}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={fieldId("email")} className={labelClasses}>
            Work email
          </label>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="name@company.com"
            value={values.email}
            onChange={(changeEvent) => update("email", changeEvent.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={
              errors.email ? fieldId("email-error") : workEmailHint ? fieldId("email-hint") : undefined
            }
            className={`${inputClasses} ${errors.email ? "border-[#b3243b]" : ""}`}
          />
          {errors.email ? (
            <p id={fieldId("email-error")} className={errorClasses}>
              {errors.email}
            </p>
          ) : workEmailHint ? (
            <p id={fieldId("email-hint")} className="mt-1.5 text-xs text-muted">
              {workEmailHint}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={fieldId("phone")} className={labelClasses}>
            Phone number
          </label>
          <input
            id={fieldId("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+971 ..."
            value={values.phone}
            onChange={(changeEvent) => update("phone", changeEvent.target.value)}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? fieldId("phone-error") : undefined}
            className={`${inputClasses} ${errors.phone ? "border-[#b3243b]" : ""}`}
          />
          {errors.phone ? (
            <p id={fieldId("phone-error")} className={errorClasses}>
              {errors.phone}
            </p>
          ) : null}
        </div>
      </div>

      <div aria-hidden="true" className="hidden">
        <label htmlFor={fieldId("website")}>Website</label>
        <input
          id={fieldId("website")}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(changeEvent) =>
            setValues((current) => ({ ...current, website: changeEvent.target.value }))
          }
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-sm font-medium text-paper transition-colors hover:bg-[#7220c4] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "submitting" ? "Sending your request…" : "Request your invitation"}
        {status === "submitting" ? null : <ArrowRightIcon />}
      </button>

      <p className="text-center text-xs leading-relaxed text-muted">
        Invitation-only. Your details are used solely to review this request — never shared
        or added to a mailing list.
      </p>
    </form>
  );
}

type StatusPanelProps = {
  icon: ReactNode;
  eyebrow: string;
  title: string;
  body: string;
  children?: ReactNode;
};

function StatusPanel({ icon, eyebrow, title, body, children }: StatusPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panelRef.current?.focus();
  }, []);

  return (
    <div
      ref={panelRef}
      tabIndex={-1}
      role="status"
      aria-live="polite"
      className="focus:outline-none"
    >
      <span className="inline-flex size-11 items-center justify-center rounded-full bg-accent-soft text-accent">
        {icon}
      </span>
      <p className="mt-4 text-[0.62rem] font-medium tracking-[0.2em] text-accent uppercase">
        {eyebrow}
      </p>
      <h3 className="mt-2 text-xl leading-snug font-normal text-midnight">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
      {children}
    </div>
  );
}
