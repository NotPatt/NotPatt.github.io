# API Product Data Integration

An n8n prototype demonstrating how to request product data from a REST API, transform the response, calculate a discounted price, write the result to Google Sheets, and return an HTTP response.

## Workflow overview

1. **Webhook:** accepts an incoming POST request and starts the workflow.
2. **HTTP Request:** requests sample product data from the DummyJSON API.
3. **Data transformation:** maps product fields and calculates a discounted price.
4. **Google Sheets:** appends the transformed product row, then checks that the row can be retrieved.
5. **HTTP responses and error handling:** returns a success response after the save/verification path and separate responses for missing product ID, API failure, and spreadsheet write failure.

## Tools

- n8n
- Webhook and Respond to Webhook nodes
- HTTP Request node
- DummyJSON sample API
- JSON field mapping and expressions
- Google Sheets
- Postman for endpoint testing

## Example calculation

For a sample product with a price of **9.99** and a discount percentage of **10.48%**:

`discountedPrice = price * (1 - discountPercentage / 100)`

`9.99 * (1 - 10.48 / 100) = 8.942148`

Rounded to two decimal places, the discounted price is **8.94**. The recorded sample output below retains the precision produced by the workflow.

## Example output

| Product ID | Product Name | Original Price | Discount Percentage | Discounted Price | Processed At |
|---:|---|---:|---:|---:|---|
| 1 | Essence Mascara Lash Princess | 9.99 | 10.48 | 8.943048 | 2027-01-01-15:02:29 |

This row is an example execution result recorded in Google Sheets.

## How to try it

1. Import the workflow JSON into your n8n instance.
2. Configure your own Google Sheets credentials and destination spreadsheet.
3. Activate or test the workflow using its Webhook test URL, and send a POST request with a JSON body.
4. Inspect the HTTP Request output and transformed values in n8n.
5. Confirm that the row was written to Google Sheets and that the endpoint returns the expected response.
6. Test the missing-product-ID, API-error, and spreadsheet-error paths separately.

The request body starts the workflow, while the product fields currently come from the configured DummyJSON endpoint. The workflow is a prototype and does not yet use a client-provided product ID to query a live catalog.

## Current scope and limitations

- This is a prototype, not a production integration.
- It uses a fixed DummyJSON sample endpoint, not a real client API or live product catalog.
- Google Sheets access requires your own credentials and spreadsheet configuration.
- Error paths are included, but response status codes and behavior should be re-tested in the target environment before production use.
- No AI agent or AI-generated decisions are used in this project.

## What this project demonstrates

- Receiving HTTP requests through a webhook
- Making a REST API request
- Working with JSON responses
- Transforming fields and calculating a percentage discount
- Writing data to Google Sheets and verifying the saved row
- Separating normal responses from API and spreadsheet error paths

## Author

[NotPatt on GitHub](https://github.com/NotPatt)
