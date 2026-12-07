# Forestwood Cottage

A hospitality website prototype for a homestay in Manali. The repository contains a static frontend and a separate experimental React voucher component.

## Status

Prototype; not a validated production booking or voucher platform. Do not use the voucher component for real monetary transactions or administrative access.

## Structure

| File | Purpose |
| --- | --- |
| `index.html` | Main website |
| `style.css` | Styles |
| `script.js` | Browser interactions and booking redirect |
| `redeem.js` | Experimental React voucher component |

## Local development

From the repository root, run `python3 -m http.server 8000` and visit `http://localhost:8000`. The separate React component imports React and lucide-react and requires its own build configuration, which is not currently included.

## Architecture

```mermaid
flowchart LR
  Browser --> Static[Static website]
  Static --> Booking[Booking redirect]
  Browser --> Demo[Separate voucher prototype]
  Demo --> Storage[Browser localStorage]
```

## Limitations

No verified backend, transactional voucher database, production authentication or deployment is provided. Browser storage is not a security boundary. See [voucher remediation](docs/voucher-remediation.md) for the proposed replacement.

## Checks

Run `python3 -m unittest discover -s tests -v` and `node --check script.js`. These are limited structural and syntax checks, not browser or integration tests.

## License

Apache-2.0; see LICENSE.
