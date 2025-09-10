export type ApplicationUpsert = {
  schemaVersion: "1.0";
  applicationId: string;
  applicant: { firstName: string; lastName: string; dob: string };
  source: "ThirdPartyAPI";
};

export function toUpsert(dto: {
  applicationId: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
}): ApplicationUpsert {
  return {
    schemaVersion: "1.0",
    applicationId: dto.applicationId,
    applicant: {
      firstName: dto.firstName,
      lastName: dto.lastName,
      dob: dto.dateOfBirth,
    },
    source: "ThirdPartyAPI",
  };
}
