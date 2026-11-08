import type { InquiryResult } from "./actions";

export const INQUIRY_INITIAL_STATE: InquiryResult = { status: "idle" } as const;
