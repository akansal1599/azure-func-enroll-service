import { app } from "@azure/functions";
import { submitApplication } from "./submitApplication.handler.js";

app.http("submitApplication", {
  methods: ["POST"],
  authLevel: "anonymous",
  handler: submitApplication,
});
