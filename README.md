# Meridian
![Meridian - Long banner](public/long_banner.png)
A browser extension that converts times between any two timezones. Highlight a time on any webpage and it will be automatically detected — just pick your timezones and convert.

## Features

- Clean, minimal UI
- Auto-detect times from selected text — highlight a time on any webpage (e.g. 3:30 PM, 14:00) before opening the extension and it will be pre-filled automatically
- Supports 12-hour and 24-hour formats — handles both AM/PM and military time input
- 600 timezones — full list sourced live from timeapi.io, covering every IANA timezone

## Installation
### Firefox (from Firefox Add-ons)
Install the add-on from https://addons.mozilla.org/en-US/firefox/addon/_meridian/
### Chromium-based Browsers (from Chrome Web Store)
Application currently being processed...

### Load manually in Firefox (for development)
 
1. Clone or download this repository
2. Open Firefox and navigate to `about:debugging`
3. Click **This Firefox** in the left sidebar
4. Click **Load Temporary Add-on...**
5. Navigate to the project folder and select `manifest.json`
6. The extension icon will appear in your toolbar

## How to Use
 
1. **Optional:** Highlight a time on any webpage before opening the extension (e.g. select `2:30 PM` on a page)
2. Click the **Meridian** icon in your browser toolbar
3. The time input will be pre-filled if a time was detected in your selection — or enter a time manually
4. Use the **from** dropdown to select the source timezone
5. Use the **to** dropdown to select the target timezone
6. Click **convert!**
7. The converted time will be displayed below the button

## Roadmap and Bug Fixes Planned
- [x] Feature: Pre-fill selected times
- [x] Feature: Conversion between IANA timezones
- [x] Feature: Add button to swap timezone inputs
- [x] Design: Updated branding 
- [ ] Fix: Remove repeated/minor/irrelevant timezones
- [ ] Fix: Sizing on Chromium browsers
- [ ] Fix: Multiple clicks resulting in multiple results
