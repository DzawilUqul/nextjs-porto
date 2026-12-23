"use client";

import { useForm, ValidationError } from "@formspree/react";

const errorClass = "mt-1.5 block text-[15px] font-medium text-red-700";

export default function ContactForm({ formId, email }: { formId: string; email: string }) {
  const [state, submit, reset] = useForm(formId);

  if (state.succeeded) {
    return (
      <div role="status" className="rounded-control bg-white p-7 text-ink lg:p-9">
        <h3 className="heading">Message sent</h3>
        <p className="mt-2 text-soft">I read every message and will reply to the email address you gave.</p>
        <button type="button" onClick={reset} className="btn btn-quiet mt-6">
          Write another message
        </button>
      </div>
    );
  }

  const formErrors = state.errors?.getFormErrors() ?? [];

  return (
    <form onSubmit={submit} className="space-y-5 rounded-control bg-white p-6 text-ink lg:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="field-label">
            Name
          </label>
          <input id="name" name="name" type="text" autoComplete="name" required className="field" />
        </div>
        <div>
          <label htmlFor="email" className="field-label">
            Email
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required className="field" />
          <ValidationError field="email" prefix="Email" errors={state.errors} className={errorClass} />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="field-label">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder="What are you building, and when do you need it?"
          className="field resize-y"
        />
        <ValidationError field="message" prefix="Message" errors={state.errors} className={errorClass} />
      </div>
      {formErrors.length > 0 && (
        <p role="alert" className="rounded-control bg-red-50 px-4 py-3 text-base text-red-800">
          Your message was not sent. Try again, or write to{" "}
          <a href={`mailto:${email}`} className="font-semibold underline">
            {email}
          </a>
          .
        </p>
      )}
      <button type="submit" disabled={state.submitting} className="btn btn-primary w-full sm:w-auto">
        {state.submitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
