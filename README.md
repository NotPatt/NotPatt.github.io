# John David Patriarca | n8n Workflow Automation Developer

Computer Science student and aspiring software developer. I build practical business automations with n8n, webhooks, Google Sheets, Gmail and JavaScript expressions.

**Live portfolio:** https://notpatt.github.io/

## Featured project: Automated Lead Follow-Up System

An n8n workflow for a fictional web development agency. It reads leads from Google Sheets, applies follow-up rules, generates personalized email previews and updates the tracking fields.

- Excludes closed accounts
- Checks email format and follow-up dates
- Prevents same-day duplicate follow-ups
- Limits each lead to three follow-ups

![Automated Lead Follow-Up workflow in n8n](assets/automation/follow-up-workflow.jpg)

**Limitations:** generates previews only and does not send email. It uses no AI and has no live CRM connection.

## Supporting project: Lead Capture & Validation Automation

A local webhook receives lead details as JSON, validates them, checks for duplicate emails, saves new leads to Google Sheets, sends a Gmail notification and returns a structured response.

![Lead Capture and Validation workflow in n8n](assets/automation/lead-capture-workflow.jpg)

**Limitations:** not publicly deployed. It has no webhook authentication, rate limiting or monitoring, and simultaneous duplicate requests are not fully protected against.

## About these projects

Both are self-built portfolio projects, tested locally with dummy data. They are not client deployments.

## Site structure

| Path | Contents |
| --- | --- |
| `index.html` | Page content |
| `style.css` | Styling and responsive layout |
| `script.js` | Mobile menu, footer year and screenshot viewer |
| `assets/automation/` | Project screenshots |

## Contact

- Email: johndavidpatriarca@gmail.com
- GitHub: https://github.com/NotPatt
