# QR Code Generator

A lightweight, client-side QR code generator web app using the public `api.qrserver.com` (GoQR) API. Customize size, colors, error correction level, margin, and output format (PNG or JPG), then preview and download.

## Features
- Generate QR codes from any text / URL / arbitrary string
- Choose output format: PNG or JPG
- Set size (100–1000 px square)
- Adjust error correction level (L, M, Q, H)
- Customize foreground (dark) and background (light) colors
- Configure quiet zone (margin)
- Live API URL preview (for debugging / learning)
- Download generated QR code

## Tech Stack
Pure front-end (HTML + CSS + Vanilla JS). No build step or server required.

## Quick Start
Just open `index.html` in a modern browser (Chrome, Firefox, Edge, Safari).

Or start a simple local server (optional):

```bash
# Python 3
python -m http.server 8080
# Then visit: http://localhost:8080/
```

## API Reference (GoQR / qrserver)
Official docs: https://goqr.me/api/

Parameters used:
- `data`: (string) Your content
- `size`: e.g. `300x300`
- `ecc`: Error correction: `L|M|Q|H`
- `margin`: Quiet zone (modules)
- `color`: Hex (without `#`) for dark modules
- `bgcolor`: Hex (without `#`) for background
- `format`: `png` or `jpg`

Example constructed URL:
```
https://api.qrserver.com/v1/create-qr-code/?data=Hello%20World&size=300x300&ecc=M&margin=4&color=000000&bgcolor=ffffff&format=png
```

## File Structure
```
QR Code Generator/
├── index.html         # UI markup
├── src/
│   ├── styles.css     # Styling (responsive, dark/light aware)
│   └── app.js         # QR generation & download logic
├── assets/            # (Reserved for future images/icons)
└── README.md
```

## Extending
Ideas:
- Add SVG option (API supports `svg`)
- Batch generation (list input -> zip download)
- Add logo overlay (canvas composition)
- Persist last settings in localStorage
- PWA support for offline usage

## Accessibility & UX
- Keyboard-friendly: `Ctrl + Enter` (or `Cmd + Enter`) submits when inside the textarea
- Status indicators: loading state, inline form errors, error toast

## License
MIT (add a LICENSE file if distributing publicly).
