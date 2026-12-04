// Lead-capture validation schema, extracted so it can be unit-tested with
// Vitest. Deno (production) imports `z` from a URL; Vitest imports it from the
// npm `zod` package. To stay compatible with both runtimes the schema is a
// factory that receives the `z` instance instead of importing zod directly:
//   - index.ts calls makeLeadSchema(z) with the Deno/URL zod
//   - tests call makeLeadSchema(z) with the npm zod
//
// Any Zod-typed param would do; we keep it loose (ZodLike) so this file never
// has to resolve a concrete zod import of its own.

// deno-lint-ignore no-explicit-any
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ZodLike = any;

// Strip HTML-ish chars to neutralise stored-XSS payloads while keeping
// normal punctuation usable for names / company names. Also trims.
export const sanitizeText = (s: string) => s.replace(/[<>]/g, "").trim();

// Count only the digits in a phone string (ignores +, spaces, (), -).
const digitCount = (s: string) => (s.match(/\d/g) || []).length;

// Strict validation schema — runs server-side on every request.
// Blocks oversized payloads, malformed phones/emails, and metadata bombs.
export const makeLeadSchema = (z: ZodLike) =>
  z.object({
    nome: z
      .string()
      .trim()
      .min(2, "Nome muito curto")
      .max(100, "Nome muito longo")
      .transform(sanitizeText),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .email("E-mail inválido")
      .max(255, "E-mail muito longo"),
    telefone: z
      .string()
      .trim()
      .max(20, "Telefone muito longo")
      // Tolerant of the front-end mask "(DD) NNNNN-NNNN" (starts with "(")
      // plus international forms. The regex gates allowed chars; the refine
      // below enforces a sane 10–15 digit count.
      .regex(/^\+?[\d\s()-]{8,20}$/, "Telefone inválido")
      .refine(
        (val: string) => {
          const n = digitCount(val);
          return n >= 10 && n <= 15;
        },
        "Telefone inválido",
      ),
    // Optional. Accepts string, "", null or absent -> becomes undefined when
    // empty. Keeps trim, max 255 and sanitizeText.
    empresa: z
      .union([z.string(), z.null()])
      .optional()
      .transform((val: string | null | undefined) => (val == null ? "" : val))
      .transform(sanitizeText)
      .refine((val: string) => val.length <= 255, "Empresa muito longa")
      .transform((val: string) => (val === "" ? undefined : val)),
    app_id: z.number().int().nonnegative(),
    app_name: z
      .string()
      .trim()
      .min(1, "App obrigatório")
      .max(255, "Nome do app muito longo")
      .transform(sanitizeText),
    existing_lead_id: z.string().uuid().optional(),
    metadata: z
      .record(z.unknown())
      .optional()
      .refine(
        (data: Record<string, unknown> | undefined) =>
          !data || JSON.stringify(data).length < 10_000,
        "Metadata muito grande",
      ),
  });
