// This file is the expected shape for Supabase generated database types.
//
// In a real project these types are generated from the Supabase schema with the
// Supabase CLI, for example from a command like:
//
//   npx supabase gen types typescript --project-id <project-ref> --schema public
//
// For this integration step the types do not need to be generated yet for the
// RPC call to be wired. The server-only client accepts a Database generic, and
// this placeholder keeps the module compiling until types are provided.
//
// IMPORTANT: do not invent schema details here. If generated types are later
// added, they should be the source of truth for table and type names only.

export type Database = {
  public: {
    Tables: {
      inquiries: {
        Row: {
          id: string;
          reference: string | null;
          name: string;
          email: string;
          phone: string | null;
          company: string | null;
          service: string | null;
          budget: string | null;
          message: string;
          preferred_contact: string | null;
          status: string | null;
          created_at: string;
          updated_at: string;
        };
        __columns__: unknown;
      };
    };
    Functions: {
      create_inquiry: {
        Args: {
          p_name: string;
          p_email: string;
          p_phone: string | null;
          p_company: string | null;
          p_service: string;
          p_budget: string | null;
          p_message: string;
          p_preferred_contact: string;
          p_idempotency_key: string;
          p_internal_notification_recipient: string;
        };
        Returns: {
          inquiry_id: string;
          reference: string;
          status: string;
        }[];
      };
    };
    Enums: Record<string, unknown>;
  };
};
