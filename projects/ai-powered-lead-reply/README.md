# AI-Powered Lead Reply Automation

An n8n portfolio project that drafts and sends short, personalized replies to new leads and records the outcome in Google Sheets.

**Demo:** [Watch the Loom walkthrough](https://www.loom.com/share/3434cd2decd34657871e3d786b411c94)

## Workflow

1. **Trigger:** n8n watches the Google Sheets tab receiving responses from a Google Form and starts when a new row is added.
2. **Generate:** Google Gemini receives the lead's name and message and is prompted to write a friendly, professional reply in 2–3 sentences, without a subject line.
3. **Send:** Gmail sends the generated reply to the email address from the response row. The subject is personalized with the lead's name.
4. **Record:** Google Sheets updates the matching response row with the AI reply and a processing timestamp.

## Tools used

- n8n
- Google Forms response spreadsheet / Google Sheets
- Google Gemini
- Gmail
- Prompt expressions that map fields from the incoming row

## What this demonstrates

- Connecting several services in a single workflow
- Passing dynamic lead data into an AI prompt
- Generating a short response based on user-submitted text
- Mapping AI output into an email
- Updating the original record for traceability

## Configuration notes

- The trigger is the Google Sheets response tab connected to Google Forms, rather than a direct Google Forms trigger.
- The workflow matches the row for its update using the form response timestamp. For production use, verify that this value is unique and stable for every response.
- The workflow should be tested with dummy leads before enabling automatic email delivery. AI-generated replies should be reviewed or constrained for sensitive, legal, medical, financial, or other high-impact inquiries.
- Usage costs depend on the selected Gemini model, account/API quota, and Gmail/Google account setup. Check the provider's current pricing and free-tier limits before deploying.
- This public portfolio repository intentionally does not include credential IDs, API keys, or the original spreadsheet URL. Configure your own credentials and test spreadsheet when recreating the workflow.

## Demo

The Loom video demonstrates the project and how the workflow is configured. The prompt can be edited in the **Message a model** node to change the reply's tone, length, or instructions.
