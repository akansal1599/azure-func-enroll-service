import type { HttpRequest, HttpResponseInit, InvocationContext } from "@azure/functions";
import { applicationSchema, type ApplicationInput } from "../domain/validator.js";
import { toUpsert } from "../domain/mapper.js";
import { getPublisher, setPublisher, type Publisher } from "../infra/publisher.js";

export async function submitApplication(
  request: HttpRequest,
  context: InvocationContext
): Promise<HttpResponseInit> {
  context.log("submit_application_called");

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return {
      status: 400,
      jsonBody: { errors: ["Invalid JSON body"] },
    };
  }

  const parsedBody = applicationSchema.safeParse(body);
  if (!parsedBody.success) {
    return {
      status: 400,
      jsonBody: { errors: parsedBody.error.issues.map((i) => i.message) },
    };
  }
  const application: ApplicationInput = parsedBody.data;
  context.log("payload_validated", { applicationId: application.applicationId });
  const processedData = toUpsert(application);

  try {
    // Custom Publisher Usage
    // const customPub: Publisher = {
    //     send: async (message) => {
    //         context.log("publishing through custom publisher", {message});
    //     }
    // }
    // setPublisher(customPub);

    await getPublisher().send(processedData);
    context.log("publish_successful", { applicationId: application.applicationId });
    return {
      status: 202,
      jsonBody: {
        applicationId: application.applicationId,
      },
    };
  } catch (e: any) {
    context.log("publish_failed", {
      applicationId: application.applicationId,
      err: e?.message ?? String(e),
    });
    return {
      status: 500,
      jsonBody: { error: "Failed. to publish " },
    };
  }
}
