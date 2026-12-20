# Partner link format

The app builds a link that a person sends to a partner. The website page ovavis.com/p shows it.
All data is in the URL fragment after "#". Browsers do not send the fragment to the server.

## URL

https://ovavis.com/p#v=1&s=2026-12-20&p=luteal&n=8&m=sensitive,tired&w=quiet,warmth

The fragment uses URLSearchParams syntax. Lists are comma separated.

## Fields

| Key | Required | Value |
|---|---|---|
| v | yes | Format version. Always 1. |
| s | yes | Day the link was made, YYYY-MM-DD. |
| p | no | Phase. One of period, follicular, fertile, ovulation, luteal, late. |
| d | no | Cycle day on day s. Integer 1 to 99. |
| n | no | Days from day s to the predicted period. Integer -60 to 99. Negative means late. |
| m | no | Feelings. Values from the list below. |
| w | no | Wishes, what helps the sender. Values from the list below. |

Feelings: sensitive, irritable, anxious, sad, tired, cramps, headache, bloated, calm, happy, energized.
Wishes: quiet, space, company, hug, warmth, help, patience, fewer_plans, talk, snacks, walk.

## Rules

1. The page shows only values from the fixed lists. It ignores unknown keys and values. The format has no free text.
2. The page counts forward from s. It shows n minus the days since s, and marks data older than 14 days as old.
3. The sender chooses every field. The app leaves out a field the sender did not choose.
4. The app never sends p=fertile or p=ovulation unless the sender turns on fertility sharing. Without it, the app sends p=follicular for those days.
5. The text and the image use the same choices and the same lists.
6. Change the format only with a new version number. The page must keep reading version 1.
