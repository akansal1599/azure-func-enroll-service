# Azure Function Enroll Service

An HTTP-triggered Azure Function written in TypeScript that processes enrollment applications.  
It validates incoming requests, transforms them into a standard format, and publishes messages to an Azure Service Bus Topic using Managed Identity for secure access.

### Key Features

- Request validation against a defined schema
- Payload transformation into `ApplicantUpsertRequest`
- Secure Service Bus publishing via Managed Identity (no secrets in code)
- Structured logging with Application Insights
- Unit tests for validation and transformation logic
