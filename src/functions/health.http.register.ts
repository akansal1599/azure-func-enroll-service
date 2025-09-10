import { app } from "@azure/functions";
import { health } from "./health.handler.js";

app.http("health", {
  methods: ["GET", "POST"],
  authLevel: "anonymous",
  handler: health,
});
