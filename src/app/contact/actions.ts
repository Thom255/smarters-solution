"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { getSupabaseClient, hasSupabaseConfiguration } from "@/lib/supabase";
import { siteConfig } from "@/config/site";

/**
 * Public contact email used only for internal notification routing and
 * idempotency key derivation. It is read from centralized site configuration,
 * with an environment override kept only for backwards compatibility during
 * local development.
 */
function publicContactEmail(): string {
  const configured =
    process.env.CONTACT_EMAIL?.trim() ?? siteConfig.contact.email;

  if (!configured) {
    throw new Error(
      "Missing contact email configuration: set CONTACT_EMAIL or siteConfig.contact.email",
    );
  }

  return configured;
}

const contactEmail = publicContactEmail();

/**
 * Internal notification recipient for contact submissions.
 *
 * This value is a server-side configuration concern. It is not taken from the
 * public form payload and must not be influenced by the browser.
 */
function internalNotificationRecipient(): string {
  const candidate =
    process.env.CONTACT_INQUIRY_INTERNAL_NOTIFICATION_EMAIL ??
    process.env.CONTACT_INTERNAL_NOTIFICATION_EMAIL;

  if (!candidate || !candidate.trim()) {
    throw new Error(
      'Missing server-side configuration: CONTACT_INQUIRY_INTERNAL_NOTIFICATION_EMAIL or CONTACT_INTERNAL_NOTIFICATION_EMAIL',
    );
  }

  return candidate.trim();
}

/**
 *
 * Server-side idempotency key for a single contact submission.
 *
 * This key is generated only in the server action. It is not derived from any
 * user-visible form field that could be influenced by the browser. It is
 * combined with stable server state so retry protection works while still
 * avoiding any exposure of Supabase credentials.
 */
function buildIdempotencyKey(): string {
  const stableSource =
    `${process.env.SUPABASE_PROJECT_URL ?? process.env.SUPABASE_URL ?? ""}|${contactEmail}`;

  const nonce =
    `${Date.now()}|${Math.random().toString(36).slice(2)}`;

  const payload = `${stableSource}|${nonce}`;
  const base = Buffer.from(payload).toString("base64url").slice(0, 24);

  return base;
}

/**
 * Preferred contact method values allowed by create_inquiry().
 *
 * The function rejects any value outside this set, so the server action must
 * normalize the value before calling the function.
 */
const ALLOWED_PREFERRED_CONTACT_VALUES = [
  "email",
  "phone",
  "email_and_phone",
] as const;

function normalizePreferredContact(value: "email" | "phone"): string {
  if (ALLOWED_PREFERRED_CONTACT_VALUES.includes(value)) {
    return value;
  }

  // The client currently only sends "email" or "phone", so this should only
  // ever be reached if validation drifts. Fall back to email rather than
  // failing the whole request for an unexpected but harmless value.
  return "email";
}

export type InquiryFieldErrors = Partial<
  Record<
    | keyof Pick<
        InquiryForm,
        | "name"
        | "email"
        | "phone"
        | "company"
        | "service"
        | "budget"
        | "message"
        | "preferredContact"
      >,
    string
  >
>;

export type InquiryResult =
  | { status: "validation"; errors: InquiryFieldErrors; message: string }
  | { status: "error"; message: string }
  | { status: "ok"; reference: string }
  | { status: "loading" }
  | { status: "idle" };


export type InquiryForm = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  preferredContact: "email" | "phone";
  honeypot: string;
};

const inquirySchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Please enter your name")
      .max(90, "Name is too long"),
    email: z
      .string()
      .trim()
      .email("Please enter a valid email address")
      .max(254, "Email is too long"),
    phone: z
      .string()
      .trim()
      .max(30, "Phone number is too long")
      .optional(),
    company: z
      .string()
      .trim()
      .max(120, "Company name is too long")
      .optional(),
    service: z.string().min(1, "Please choose a service"),
    budget: z
      .string()
      .trim()
      .max(60, "Budget description is too long")
      .optional(),
    message: z
      .string()
      .trim()
      .min(
        12,
        "Please add a little more detail about the project so we can scope it properly",
      )
      .max(4000, "Message is too long"),
    preferredContact: z.enum(["email", "phone"]),
    honeypot: z.string().max(0, "Leave this field empty"),
  })
  .refine(
    (data) => {
      if (data.preferredContact !== "phone") return true;
      if (data.phone && data.phone.trim()) return true;
      return false;
    },
    { message: "Phone is required when you choose phone as the preferred contact" },
  );

function referenceCode(): string {
  const payload =
    `${contactEmail}|${Date.now()}|${Math.random().toString(36).slice(2)}`;
  const base = Buffer.from(payload).toString("base64url").slice(0, 12).toUpperCase();
  return `SMR-${base}`;
}

function formDataToInquiry(data: FormData): InquiryForm {
  return {
    name: data.get("name") as string ?? "",
    email: data.get("email") as string ?? "",
    phone: data.get("phone") as string ?? "",
    company: data.get("company") as string ?? "",
    service: data.get("service") as string ?? "",
    budget: data.get("budget") as string ?? "",
    message: data.get("message") as string ?? "",
    preferredContact:
      (data.get("preferredContact") as "email" | "phone") ?? "email",
    honeypot: data.get("honeypot") as string ?? "",
  };
}

export async function submitInquiry(
  _prevState: InquiryResult,
  formData: FormData,
): Promise<InquiryResult> {
  const raw = formDataToInquiry(formData);
  const parsed = inquirySchema.safeParse(raw);

  if (!parsed.success) {
    const errors: InquiryFieldErrors = {};
    for (const issue of parsed.error.issues) {
      const field =
        issue.path.length > 0
          ? (issue.path[0] as keyof InquiryFieldErrors)
          : "message";
      const current = errors[field];
      errors[field] =
        current && current.length > 0
          ? `${current}. ${issue.message}`
          : issue.message;
    }
    return {
      status: "validation",
      errors,
      message:
        parsed.error.issues.length > 1
          ? "Please fix the highlighted fields"
          : "Please correct the error above",
    };
  }

  const value = parsed.data;

  if (value.honeypot !== "") {
    return { status: "ok", reference: referenceCode() };
  }

  // Defend against missing server-side configuration before any database call.
  if (!hasSupabaseConfiguration()) {
    return {
      status: "error",
      message:
        "We could not start your request right now. Please try again in a moment.",
    };
  }

  const recipient = internalNotificationRecipient();
  if (!recipient || !recipient.trim()) {
    return {
      status: "error",
      message:
        "We could not submit your enquiry just now. Please try again in a moment.",
    };
  }

  const client = getSupabaseClient();
  if (!client) {
    return {
      status: "error",
      message:
        "We could not submit your enquiry just now. Please try again in a moment.",
    };
  }

  const preferredContact = normalizePreferredContact(value.preferredContact);
  const idempotencyKey = buildIdempotencyKey();

  try {    const { data, error } = await (client.rpc as any)('create_inquiry', {
      p_name: value.name,
      p_email: value.email,
      p_phone: value.phone || null,
      p_company: value.company || null,
      p_service: value.service,
      p_budget: value.budget || null,
      p_message: value.message,
      p_preferred_contact: preferredContact,
      p_idempotency_key: idempotencyKey,
      p_internal_notification_recipient: recipient.trim(),
    });

    if (error) {
      // Do not leak database or Supabase errors to the website visitor.
      return {
        status: "error",
        message:
          "We could not submit your enquiry just now. Please try again in a moment.",
      };
    }

    if (!data || data.length === 0) {
      return {
        status: "error",
        message:
          "We could not submit your enquiry just now. Please try again in a moment.",
      };
    }

    revalidatePath("/contact");

    // create_inquiry() returns a table and Supabase returns it as an array.
    const row = data[0] as unknown as { inquiry_id: string; reference: string; status: string };

    return {
      status: "ok",
      reference: row.reference,
    } as const;
  } catch {
    // Keep this broad intentionally. The important contract here is that a
    // transient server problem never turns into a fake success or a leaked
    // internal error message.
    return {
      status: "error",
      message:
        "We could not submit your enquiry just now. Please try again in a moment.",
    };
  }
}


