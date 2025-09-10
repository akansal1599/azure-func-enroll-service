import { z } from "zod";

export const applicationSchema = z.object({
  applicationId: z.string().min(1, "applicationId is required"),
  firstName: z.string().min(1, "firstName is required"),
  lastName: z.string().min(1, "lastName is required"),
  dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "dateOfBirth must be yyyy-mm-dd"),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;
