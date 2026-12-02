import { describe, it, expect } from "vitest";
import { z } from "zod";
import { makeLeadSchema } from "../../supabase/functions/capture-lead/schema";

// Build the schema with the npm `zod` (production uses the Deno/URL zod).
const leadSchema = makeLeadSchema(z);

// Minimal valid payload; override per-test.
const base = {
  nome: "ALLINE ISABEL DA MOTA",
  email: "fernando.aurelio@gmail.com",
  telefone: "(55) 62985-1390",
  empresa: null,
  app_id: 1,
  app_name: "HelpERP",
};

describe("capture-lead schema", () => {
  it("accepts the exact payload from the production repro (empresa null)", () => {
    const result = leadSchema.safeParse(base);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.nome).toBe("ALLINE ISABEL DA MOTA");
      expect(result.data.email).toBe("fernando.aurelio@gmail.com");
      expect(result.data.telefone).toBe("(55) 62985-1390");
      expect(result.data.empresa).toBeUndefined();
      expect(result.data.app_id).toBe(1);
      expect(result.data.app_name).toBe("HelpERP");
    }
  });

  describe("empresa", () => {
    it("accepts null -> undefined", () => {
      const r = leadSchema.safeParse({ ...base, empresa: null });
      expect(r.success).toBe(true);
      if (r.success) expect(r.data.empresa).toBeUndefined();
    });

    it("accepts empty string -> undefined", () => {
      const r = leadSchema.safeParse({ ...base, empresa: "" });
      expect(r.success).toBe(true);
      if (r.success) expect(r.data.empresa).toBeUndefined();
    });

    it("accepts whitespace-only -> undefined", () => {
      const r = leadSchema.safeParse({ ...base, empresa: "   " });
      expect(r.success).toBe(true);
      if (r.success) expect(r.data.empresa).toBeUndefined();
    });

    it("accepts absent (undefined) -> undefined", () => {
      const { empresa: _omit, ...withoutEmpresa } = base;
      const r = leadSchema.safeParse(withoutEmpresa);
      expect(r.success).toBe(true);
      if (r.success) expect(r.data.empresa).toBeUndefined();
    });

    it("keeps a real company name and strips <> tags", () => {
      const r = leadSchema.safeParse({ ...base, empresa: "  Help<script>Digital  " });
      expect(r.success).toBe(true);
      if (r.success) expect(r.data.empresa).toBe("HelpscriptDigital");
    });

    it("rejects an oversized company name", () => {
      const r = leadSchema.safeParse({ ...base, empresa: "a".repeat(256) });
      expect(r.success).toBe(false);
    });
  });

  describe("telefone", () => {
    const valid = [
      "(55) 62985-1390",
      "(62) 98515-1390",
      "+55 (62) 98515-1390",
      "62985139000",
    ];
    for (const telefone of valid) {
      it(`accepts "${telefone}"`, () => {
        const r = leadSchema.safeParse({ ...base, telefone });
        expect(r.success).toBe(true);
      });
    }

    const invalid = [
      "abc",
      "123",
      "(12) 345",
      "<script>alert(1)</script>",
      "99999-9999x",
      "",
    ];
    for (const telefone of invalid) {
      it(`rejects "${telefone}"`, () => {
        const r = leadSchema.safeParse({ ...base, telefone });
        expect(r.success).toBe(false);
        if (!r.success) {
          expect(r.error.flatten().fieldErrors.telefone).toContain(
            "Telefone inválido",
          );
        }
      });
    }

    it("rejects more than 15 digits", () => {
      const r = leadSchema.safeParse({ ...base, telefone: "1234567890123456" });
      expect(r.success).toBe(false);
    });
  });

  describe("email", () => {
    it("rejects an invalid e-mail", () => {
      const r = leadSchema.safeParse({ ...base, email: "not-an-email" });
      expect(r.success).toBe(false);
      if (!r.success) {
        expect(r.error.flatten().fieldErrors.email).toContain("E-mail inválido");
      }
    });

    it("lowercases the e-mail", () => {
      const r = leadSchema.safeParse({ ...base, email: "Fernando@Example.COM" });
      expect(r.success).toBe(true);
      if (r.success) expect(r.data.email).toBe("fernando@example.com");
    });
  });

  describe("nome", () => {
    it("rejects a too-short name", () => {
      const r = leadSchema.safeParse({ ...base, nome: "A" });
      expect(r.success).toBe(false);
      if (!r.success) {
        expect(r.error.flatten().fieldErrors.nome).toContain("Nome muito curto");
      }
    });

    it("strips <> tags from the name", () => {
      const r = leadSchema.safeParse({ ...base, nome: "Joao <script>Silva" });
      expect(r.success).toBe(true);
      if (r.success) expect(r.data.nome).toBe("Joao scriptSilva");
    });
  });
});
