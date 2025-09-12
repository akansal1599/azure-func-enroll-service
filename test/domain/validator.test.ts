import { applicationSchema } from "../../src/domain/validator.ts";

describe("applicationSchema", () => {
  it("accepts a valid payload", () => {
    const ok = applicationSchema.safeParse({
      applicationId: "APP-1",
      firstName: "Abhishek",
      lastName: "Kansa",
      dateOfBirth: "1999-01-01",
    });
    expect(ok.success).toBe(true);
  });

  it("rejects bad date format", () => {
    const bad = applicationSchema.safeParse({
      applicationId: "APP-2",
      firstName: "Abhishek",
      lastName: "Kansal",
      dateOfBirth: "01-01-1999",
    });
    expect(bad.success).toBe(false);
    if (!bad.success) {
      const msgs = bad.error.issues.map((i) => i.message);
      expect(msgs).toContain("dateOfBirth must be yyyy-mm-dd");
    }
  });

  it("rejects missing fields", () => {
    const bad = applicationSchema.safeParse({});
    expect(bad.success).toBe(false);
  });
});
