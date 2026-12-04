import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cx } from "./ui";
import { auditForm, diagnose, site } from "../content";

const SUBJECT = "Creative audit request";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REQUIRED = ["name", "email", "brand"];

const SYMPTOM_LABEL = "What are you seeing?";
const symptomOptions = [...diagnose.cases.map((c) => c.symptom), "Something else"];

const initialValues = { name: "", email: "", brand: "", spend: "", symptom: "", problem: "" };

// Set by the "Diagnose the readout" CTA (see Diagnose.jsx).
function storedSymptom() {
  try {
    const value = sessionStorage.getItem("symptom");
    return symptomOptions.includes(value) ? value : null;
  } catch {
    return null;
  }
}

const labelClass = "block font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-black/65";
const inputClass =
  "mt-2 block w-full rounded-none border-0 border-b border-black/25 bg-transparent px-0 py-2.5 text-[1.125rem] text-black outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-black/40 hover:border-black/50 focus:border-black focus:shadow-[0_1px_0_0_#000] aria-[invalid=true]:border-black";

function validate(values) {
  const errors = {};
  for (const key of REQUIRED) {
    if (!values[key].trim()) errors[key] = "Required";
  }
  if (!errors.email && !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Enter a valid email";
  }
  return errors;
}

function mailtoHref(values) {
  const fields = { ...auditForm.fields, symptom: SYMPTOM_LABEL };
  const body = ["name", "email", "brand", "spend", "symptom", "problem"]
    .map((key) => `${fields[key]}: ${values[key].trim() || "-"}`)
    .join("\n");
  return `mailto:${site.email}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(body)}`;
}

function Field({ id, label, error, className, children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-black">
          {error}
        </p>
      )}
    </div>
  );
}

function TextField({ name, error, multiline, fieldClassName, ...rest }) {
  const Tag = multiline ? "textarea" : "input";
  const id = `audit-${name}`;
  return (
    <Field id={id} label={auditForm.fields[name]} error={error} className={fieldClassName}>
      <Tag
        id={id}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cx(inputClass, multiline && "resize-y leading-relaxed")}
        {...rest}
      />
    </Field>
  );
}

function Pills({ name, legend, options, value, onChange }) {
  return (
    <fieldset className="sm:col-span-2">
      <legend className={labelClass}>{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option} className="relative">
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
              className="peer sr-only"
            />
            <span className="inline-flex h-10 cursor-pointer items-center rounded-full border border-black/25 px-4 text-[0.9375rem] font-medium text-black transition-colors duration-300 hover:border-black peer-checked:border-black peer-checked:bg-black peer-checked:text-acid peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-black">
              {option}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Success({ body }) {
  const heading = useRef(null);
  useEffect(() => heading.current?.focus(), []);
  return (
    <div className="animate-rise">
      <p ref={heading} tabIndex={-1} className="display text-[clamp(2rem,5vw,3.25rem)] outline-none">
        {auditForm.success.title}
      </p>
      <p className="mt-4 max-w-md text-[1.0625rem] leading-relaxed text-black/65">{body}</p>
    </div>
  );
}

export default function AuditForm() {
  const [values, setValues] = useState(initialValues);
  const [status, setStatus] = useState("idle");
  const [attempted, setAttempted] = useState(false);
  const formRef = useRef(null);

  // Effects only run in the browser, so sessionStorage is safe here.
  useEffect(() => {
    const pull = () => {
      const symptom = storedSymptom();
      if (symptom) setValues((prev) => ({ ...prev, symptom }));
    };
    pull();
    window.addEventListener("symptom", pull);
    return () => window.removeEventListener("symptom", pull);
  }, []);

  const errors = attempted ? validate(values) : {};
  const sending = status === "sending";

  const set = (key) => (event) => setValues((prev) => ({ ...prev, [key]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;

    if (event.currentTarget.elements.company_fax.value) {
      setStatus("sent");
      return;
    }

    const found = validate(values);
    setAttempted(true);
    const firstInvalid = REQUIRED.find((key) => found[key]);
    if (firstInvalid) {
      formRef.current.elements[firstInvalid].focus();
      return;
    }

    if (!site.formEndpoint) {
      window.location.href = mailtoHref(values);
      setStatus("mailed");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...values, _subject: SUBJECT }),
      });
      const data = await res.json().catch(() => ({}));
      setStatus(res.ok && String(data.success) !== "false" ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent" || status === "mailed") {
    return (
      <div aria-live="polite">
        <Success body={status === "sent" ? auditForm.success.body : auditForm.mailFallback} />
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate aria-labelledby="audit-form-title" className="relative text-black">
      <h3 id="audit-form-title" className={labelClass}>
        {auditForm.title}
      </h3>

      <div className="mt-8 grid gap-x-8 gap-y-9 sm:grid-cols-2">
        <TextField
          name="name"
          error={errors.name}
          value={values.name}
          onChange={set("name")}
          type="text"
          autoComplete="name"
          required
        />
        <TextField
          name="email"
          error={errors.email}
          value={values.email}
          onChange={set("email")}
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          required
        />
        <TextField
          name="brand"
          error={errors.brand}
          value={values.brand}
          onChange={set("brand")}
          type="text"
          inputMode="url"
          autoComplete="url"
          autoCapitalize="none"
          spellCheck={false}
          required
          fieldClassName="sm:col-span-2"
        />
        <Pills
          name="spend"
          legend={auditForm.fields.spend}
          options={auditForm.spendOptions}
          value={values.spend}
          onChange={(spend) => setValues((prev) => ({ ...prev, spend }))}
        />
        <Pills
          name="symptom"
          legend={SYMPTOM_LABEL}
          options={symptomOptions}
          value={values.symptom}
          onChange={(symptom) => setValues((prev) => ({ ...prev, symptom }))}
        />
        <TextField
          name="problem"
          value={values.problem}
          onChange={set("problem")}
          multiline
          rows={3}
          fieldClassName="sm:col-span-2"
        />
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="company_fax">Company fax</label>
        <input id="company_fax" name="company_fax" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={sending}
          className="group/btn inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-black px-8 text-base font-medium tracking-[-0.01em] text-white transition-[background-color,transform,opacity] duration-300 hover:bg-night/80 focus-visible:outline-black active:scale-[0.98] disabled:cursor-wait disabled:opacity-70 sm:w-auto"
        >
          {sending ? auditForm.sending : auditForm.submit}
          <ArrowUpRight
            className="size-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
            aria-hidden="true"
          />
        </button>

        <div aria-live="polite" className="text-[0.9375rem] text-black/65">
          {sending && <p className="sr-only">{auditForm.sending}</p>}
          {status === "error" && (
            <p>
              {auditForm.error}{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-medium text-black underline decoration-black/40 underline-offset-4 hover:decoration-black focus-visible:outline-black"
              >
                {site.email}
              </a>
            </p>
          )}
        </div>
      </div>

      {site.bookingUrl && (
        <a
          href={site.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-black underline decoration-black/40 underline-offset-4 transition-colors duration-300 hover:decoration-black focus-visible:outline-black"
        >
          {auditForm.booking}
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </form>
  );
}
