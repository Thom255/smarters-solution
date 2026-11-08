"use client";

import { useActionState } from "react";
import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { InputField } from "@/components/ui/form-field";
import { TextareaField } from "@/components/ui/textarea-field";
import {
  type InquiryResult,
  type InquiryFieldErrors,
  submitInquiry,
} from "./actions";
import { INQUIRY_INITIAL_STATE } from "./shared";
import { siteConfig } from "@/config/site";
import { ServiceSelect } from "./service-select";

function errorField(errors: InquiryFieldErrors, key: keyof InquiryFieldErrors): string | undefined {
  const value = errors[key];
  return value;
}

function ContactMethodField({
  disabled,
  preferredContactName = "preferredContact",
}: {
  disabled: boolean;
  preferredContactName?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor="preferred-contact"
        className="block text-sm font-medium text-ink-800"
      >
        Preferred contact method *
      </label>
      <p className="mt-1.5 text-sm text-ink-500">
        Choose email or phone. Phone is required if you choose phone.
      </p>
      <div className="mt-1 grid grid-cols-2 gap-3">
        <label className="cursor-pointer">
          <input
            type="radio"
            name={preferredContactName}
            value="email"
            defaultChecked
            className="mt-1 size-4 border-ink-300 text-brand-600 focus:ring-brand-500"
            disabled={disabled}
          />
          <span className="ml-2 text-sm text-ink-700">Email</span>
        </label>
        <label className="cursor-pointer">
          <input
            type="radio"
            name={preferredContactName}
            value="phone"
            className="mt-1 size-4 border-ink-300 text-brand-600 focus:ring-brand-500"
            disabled={disabled}
          />
          <span className="ml-2 text-sm text-ink-700">Phone</span>
        </label>
      </div>
    </div>
  );
}

export function ContactFormClient({
  initialState,
  isSubmitting = false,
}: {
  initialState?: InquiryResult;
  isSubmitting?: boolean;
}) {
  const [state, , formIsSubmitting] = useActionState<
    InquiryResult,
    FormData
  >(submitInquiry, initialState ?? { status: "loading" });

  const effectiveSubmitting = isSubmitting || formIsSubmitting;
  const errors: InquiryFieldErrors = "errors" in state ? state.errors : {};
  const message = "message" in state ? state.message : undefined;

  return (
    <>
      <h3 className="text-xl tracking-[-0.02em]">Send a project enquiry</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-500">
        All fields marked with * are required.
      </p>

      <form
        action={submitInquiry as unknown as (payload: FormData) => void}
        className="mt-6 space-y-5"
        noValidate
      >
        <InputField
          label="Full name"
          name="name"
          type="text"
          required
          placeholder="Amara Nkem"
          autoComplete="name"
          disabled={effectiveSubmitting}
          error={errorField(errors, "name")}
        />

        <InputField
          label="Email address"
          name="email"
          type="email"
          required
          placeholder="amara@company.com"
          autoComplete="email"
          hint="We use this to reply to your enquiry"
          disabled={effectiveSubmitting}
          error={errorField(errors, "email")}
        />

        <InputField
          label="Phone number"
          name="phone"
          type="tel"
          placeholder="+255 61 123 4567"
          autoComplete="tel"
          hint="Optional, but helpful if you prefer a call"
          disabled={effectiveSubmitting}
          error={errorField(errors, "phone")}
        />

        <div className="grid gap-5">
          <ServiceSelect
            label="Service required"
            name="service"
            required
            disabled={effectiveSubmitting}
            error={errorField(errors, "service")}
          />

          <InputField
            label="Company / organization"
            name="company"
            type="text"
            placeholder="Acme Ltd"
            autoComplete="organization"
            hint="Optional"
            disabled={effectiveSubmitting}
            error={errorField(errors, "company")}
          />
        </div>

        <div className="grid gap-5">
          <InputField
            label="Project budget"
            name="budget"
            type="text"
            placeholder="Around, not exact"
            hint="Optional — a rough range is fine"
            disabled={effectiveSubmitting}
            error={errorField(errors, "budget")}
          />

          <ContactMethodField disabled={effectiveSubmitting} />
        </div>

        <TextareaField
          label="Project description"
          name="message"
          required
          placeholder="Tell us what you are trying to build, who will use it, and any must-have features or deadlines."
          hint="A short paragraph is enough to start"
          disabled={effectiveSubmitting}
          error={errorField(errors, "message")}
          rows={4}
        />

        <p className="sr-only">Leave this field empty.</p>
        <input
          type="text"
          name="honeypot"
          tabIndex={-1}
          autoComplete="off"
          className="sr-only"
        />

        {message && <p className="text-sm text-rose-600">{message}</p>}

        <Button
          type="submit"
          variant="primary"
          size="md"
          className="w-full"
          disabled={effectiveSubmitting}
        >
          {effectiveSubmitting ? "Sending…" : "Send enquiry"}
          <ArrowRight className="size-4" />
        </Button>
      </form>

      {state.status === "ok" && (
        <div className="mt-6 space-y-5">
          <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800">
            <Check className="size-5 shrink-0" />
            <p className="text-sm leading-relaxed">
              We have received your enquiry and will reply within one business
              day.
            </p>
          </div>

          <div className="rounded-xl border border-ink-100 bg-ink-50 p-5 text-sm text-ink-700">
            <p className="font-medium">Reference</p>
            <p className="mt-1 font-mono text-ink-900">{state.reference}</p>
          </div>

          <p className="text-sm leading-relaxed text-ink-500">
            While you wait, you can look at our services to see which option
            fits best.
          </p>

          <Button
            href="/services"
            variant="secondary"
            size="lg"
            className="w-full"
          >
            View services
            <ArrowRight className="size-4" />
          </Button>

          <Button
            href={`mailto:${siteConfig.contact.email ?? "hello@smartersolution.com"}`}
            variant="outlineLight"
            size="lg"
            className="w-full"
          >
            Email us directly
          </Button>
        </div>
      )}
    </>
  );
}
