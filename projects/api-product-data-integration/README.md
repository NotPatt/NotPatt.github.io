# API Product Data Integration

An n8n learning project demonstrating how to request data from a REST API, transform the response, calculate a discounted price, and write the result to Google Sheets.

## Workflow overview

1. **Manual trigger:** starts the workflow when the user executes it in n8n.
2. **HTTP Request:** requests sample product data from the DummyJSON API.
3. **Data transformation:** maps the returned product fields and calculates a discounted price.
4. **Google Sheets:** writes the transformed product data to a spreadsheet.
5. **Error handling:** includes separate handling paths for API request failures and spreadsheet write failures.

## Tools

- n8n
- HTTP Request node
- DummyJSON sample API
- JSON data mapping and expressions
- Google Sheets

## Example calculation

For a sample product with a price of **9.99** and a discount percentage of **10.48%**:

`discountedPrice = price * (1 - discountPercentage / 100)`

`9.99 * (1 - 10.48 / 100) = 8.942148`

Rounded to two decimal places, the discounted price is **8.94**.

The calculation is an example of the transformation logic. The actual output depends on the product data returned by the API and the expressions configured in the workflow.

## Example output

The workflow produced the following sample row when processing product ID 1:

| Product ID | Product Name | Original Price | Discount Percentage | Discounted Price | Processed At |
|---:|---|---:|---:|---:|---|
| 1 | Essence Mascara Lash Princess | 9.99 | 10.48 | 8.943048 | 2027-01-01-15:02:29 |

This is an example execution result recorded in Google Sheets. The discounted price is shown at the precision returned by the workflow, rather than rounded to two decimal places.

## How to try it

1. Import the workflow JSON into your own n8n instance, if a sanitized export is provided alongside this README.
2. Configure your own Google Sheets credentials and destination spreadsheet.
3. Execute the workflow manually.
4. Inspect the HTTP Request output and confirm the transformed values.
5. Confirm that the row was written to Google Sheets.
6. Test the API and spreadsheet error paths separately.

## Current scope and limitations

- This is a prototype, not a production integration.
- It starts manually; it does not automatically poll or react to a client system.
- It uses a fixed DummyJSON sample endpoint, not a real client API or live product catalog.
- Google Sheets access requires the user's own credentials and spreadsheet configuration.
- Error paths are included in the workflow, but behavior should be re-tested in the target environment before production use.
- No AI agent or AI-generated decisions are used in this project.

## What this project demonstrates

- Making an HTTP request to a REST API
- Working with JSON responses
- Transforming fields for downstream use
- Calculating a percentage discount
- Writing transformed data to Google Sheets
- Separating API and spreadsheet failure handling

## Author

[NotPatt on GitHub](https://github.com/NotPatt)
