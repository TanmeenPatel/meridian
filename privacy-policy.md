# Privacy Policy

**Last updated:** July 14, 2026

Meridian ("the extension") is a browser extension that converts times between timezones. This policy explains what data the extension accesses and how it is used.

## Data Collection
Meridian does **not** collect, store, transmit, or sell any personal data, browsing history, or usage analytics. There is no backend server operated by the developer, no user accounts, and no analytics or tracking code of any kind.

## What the Extension Accesses, and Why
**Selected text on the active tab**
When you open the Meridian popup, the extension reads any text you have highlighted on the current page in order to detect a time (e.g., "3:45 PM") and pre-fill the conversion form. This happens only when you actively open the extension — never in the background, and never on tabs you haven't interacted with. This text is processed entirely locally in your browser and is never transmitted anywhere.

**Timezone data (third-party API)**
To perform time conversions, Meridian sends timezone identifiers (e.g., "Europe/London") to [TimeAPI.io](https://timeapi.io), a free public API, in order to retrieve the current time or offset for that zone. No personal data, browsing history, or identifying information is included in these requests — only the timezone name and, when applicable, a time value you entered. Please refer to [TimeAPI.io's own policies](https://timeapi.io) for how they handle requests made to their service.

## Data Sharing
Meridian does not share any data with third parties, other than the timezone requests described above, which are necessary for the extension's core functionality.

## Changes to This Policy
If this policy changes, the updated version will be posted at this same URL with a revised "Last updated" date.

## Contact

If you have questions about this privacy policy, please open an issue on this repository.
