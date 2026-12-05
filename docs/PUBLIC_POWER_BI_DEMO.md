# Public Power BI portfolio demo

Published with the owner’s explicit confirmation on 2026-12-05 using Power BI Service → File → Embed report → Publish to web (public).

Report: AeroInsightBI. Report ID: b063b455-0360-40f8-b92c-4eeaa0944c86. Workspace: My workspace.

Public demo: https://app.powerbi.com/view?r=eyJrIjoiMDlhODAwNTUtNDlkNC00MjQ1LThlNWYtOTEwY2VjM2UxNWI5IiwidCI6ImU3ODg5YmJkLTdjZDgtNGVlZS05ZDA3LTE4ZDA1ZjlmNDhjMSIsImMiOjh9&pageName=overview

The portfolio card and both case-study live-app buttons use this public URL. `pageName=overview` opens the Executive overview instead of the saved tooltip helper page. The authenticated `/groups/me/reports/...` authoring link is not the recruiter demo.

Verified in a separate in-app browser session without Microsoft sign-in: the native report rendered and January filtering changed total flights from 7M to 540K and on-time arrivals from 77.7% to 81.2% (rounded display). The selection was cleared after testing. Five primary pages are available through the Pages control.

The local model definitions read twelve official public BTS 2025 Reporting Carrier CSVs; dimensions derive from those records, and two numeric parameter tables control minimum volume and Top N. No additional private data source was found in the definitions. Publish to web exposes the semantic model publicly; later report changes also propagate to the public version. Do not add confidential data to this published model.
