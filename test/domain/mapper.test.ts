import { toUpsert } from "../../src/domain/mapper.ts";

describe("toUpsert", () => {
  it("maps DTO to ApplicantUpsertRequest", () => {
    const dto = {
      applicationId: "APP-1",
      firstName: "Abhishek",
      lastName: "Kansal",
      dateOfBirth: "1999-01-01",
    };

    const msg = toUpsert(dto);
    expect(msg.schemaVersion).toBe("1.0");
    expect(msg.applicationId).toBe("APP-1");
    expect(msg.applicant).toEqual({
      firstName: "Abhishek",
      lastName: "Kansal",
      dob: "1999-01-01",
    });
    expect(msg.source).toBe("ThirdPartyAPI");
  });
});
