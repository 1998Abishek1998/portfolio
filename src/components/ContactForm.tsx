import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import ReCAPTCHA from "react-google-recaptcha";
import { email as myEmail } from "../content/site";
import ErrorBoundary from "./ErrorBoundary";

const emptyForm = { name: "", email: "", message: "" };
type Form = typeof emptyForm;
type Field = keyof Form;

const fields: { name: Field; label: string; placeholder: string; autoComplete?: string }[] = [
  { name: "name", label: "Name", placeholder: "John", autoComplete: "name" },
  { name: "email", label: "Email", placeholder: "john@example.com", autoComplete: "email" },
  { name: "message", label: "Your Message", placeholder: "Write your thoughts here..." },
];

const validate = ({ name, email, message }: Form) => {
  const errors: Partial<Form> = {};
  if (!name.trim()) errors.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) errors.email = "Enter a valid email address.";
  if (message.trim().length < 6) errors.message = "Write at least 6 characters.";
  return errors;
};

const ContactForm = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const captchaRef = useRef<ReCAPTCHA>(null);
  const [form, setForm] = useState(emptyForm);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [token, setToken] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ failed: false, text: "" });

  const errors = validate(form);
  const firstInvalid = fields.find(({ name }) => errors[name])?.name;

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setStatus({ failed: false, text: "" });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (firstInvalid) {
      setTouched({ name: true, email: true, message: true });
      setStatus({ failed: false, text: "" });
      formRef.current?.querySelector<HTMLElement>(`[name=${firstInvalid}]`)?.focus();
      return;
    }
    if (!token) {
      setStatus({ failed: true, text: "Please complete the captcha first." });
      return;
    }

    setSending(true);
    setStatus({ failed: false, text: "" });
    try {
      await emailjs.send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: "Abishek Timsina",
          from_email: form.email,
          to_email: myEmail,
          message: form.message,
          // EmailJS checks this when reCAPTCHA is enabled on the template.
          "g-recaptcha-response": token,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY,
      );
      setForm(emptyForm);
      setTouched({});
      setStatus({ failed: false, text: "Thank you! Your message was sent." });
    } catch (error) {
      console.error(error);
      setStatus({ failed: true, text: "Your message was not sent. Try again, or email me." });
    } finally {
      // Captcha tokens work only once.
      captchaRef.current?.reset();
      setToken(null);
      setSending(false);
    }
  };

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      className="mt-14 flex w-full flex-col gap-7"
    >
      {fields.map(({ name, label, placeholder, autoComplete }) => {
        const error = touched[name] ? errors[name] : undefined;
        const props = {
          id: name,
          name,
          placeholder,
          autoComplete,
          required: true,
          readOnly: sending,
          value: form[name],
          onChange: handleChange,
          onBlur: () => setTouched((current) => ({ ...current, [name]: true })),
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `${name}-error` : undefined,
          className: "input",
        };
        return (
          <div key={name}>
            <label htmlFor={name} className="font-semibold text-white">
              {label}
            </label>
            {name === "message" ? (
              <textarea rows={4} {...props} />
            ) : (
              <input type={name === "email" ? "email" : "text"} {...props} />
            )}
            {error && (
              <p id={`${name}-error`} className="mt-1 text-sm text-red-300">
                {error}
              </p>
            )}
          </div>
        );
      })}

      {!firstInvalid && (
        <ErrorBoundary
          fallback={
            <p role="alert" className="text-white-100">
              The captcha could not load. Please email me instead.
            </p>
          }
        >
          <ReCAPTCHA
            ref={captchaRef}
            sitekey={import.meta.env.VITE_APP_RECAPTCHA_KEY}
            onChange={setToken}
          />
        </ErrorBoundary>
      )}

      <button type="submit" disabled={sending} className="btn disabled:opacity-60">
        {sending ? "Sending..." : "Submit"}
      </button>
      <p role="status" className={status.failed ? "text-red-300" : "text-green-300"}>
        {status.text}
      </p>
    </form>
  );
};

export default ContactForm;
