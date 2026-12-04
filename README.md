# Khaata - Phone Page

A multi-user, online-only phone page for Khaata (your simple account book), built with plain HTML, CSS, and JavaScript. Designed to run directly in mobile browsers and hostable on GitHub Pages.

## Features

- **Multi-User Authentication:** Anyone can sign up with email and password (minimum 10 characters). Includes email confirmation resend, password reset via email, and in-app password recovery.
- **Account & Profile Setup:** First-time onboarding prompts for business name and display currency (PKR, USD, EUR, GBP, AED, SAR, INR, BDT, or custom ISO / abbreviation code). The header Account panel allows reviewing and editing business name and currency at any time, plus secure logout.
- **Data Isolation:** All income, expenses, breakdown lines, and history entries are strictly isolated per user via database Row Level Security (`user_id`).
- **Income & Expense Tracking:** Add, edit, and soft-delete income and itemized expenses with quick `Today`/`Yesterday` date chips, one-tap breakdown auto-allocation, date-grouped lists, and real-time search.
- **Summary & Analytics:** Real-time daily, monthly, and yearly totals with one-tap period steppers, net profit margin percentage, income/expense ratio bar, and itemized period expense breakdown.
- **PWA & Mobile Ready:** Installable Web App Manifest (`manifest.json`), vector/PNG icons, light/dark theme support, and safe-area edge-to-edge polish.
- **Privacy & Clean Logout:** Complete in-memory and UI state clearance upon sign-out so consecutive users on a shared phone never see another user's data.
- **Legal Transparency:** Built-in draft Terms of Service (`pages/terms.html`) and Privacy Policy (`pages/privacy.html`).

## Project Structure

```text
money-tracker/
├── index.html              # Main app entry point
├── manifest.json           # PWA manifest
├── config.js               # Supabase URL & public publishable key
├── dev-server.js           # Local Node static dev server
├── favicon.ico             # Root browser favicon fallback
├── apple-touch-icon.png    # Root iOS touch icon fallback
├── css/
│   └── style.css           # Design tokens, light/dark theme, mobile styles
├── js/
│   └── app.js              # Multi-user auth, CRUD, search & summary logic
├── pages/
│   ├── privacy.html        # Privacy Policy
│   └── terms.html          # Terms of Service
├── assets/
│   └── icons/              # SVG & PNG app icons
├── scripts/
│   ├── generate-icons.js   # Icon rasterizer & SVG generator
│   └── generate-icons.html # Browser icon preview/export tool
└── vendor/
    └── supabase.js         # Vendored Supabase JS client
```

## Local Testing

1. Open a terminal in this directory.
2. Run:
   ```bash
   node dev-server.js
   ```
3. Open your browser to [http://localhost:8080](http://localhost:8080).

## Configuration

Configure your public Supabase key in `config.js`:
- Open `config.js`.
- Replace `"PASTE_PUBLISHABLE_KEY_HERE"` with your project's publishable (anon) key:
  ```javascript
  const SUPABASE_KEY = "your-actual-anon-key";
  ```

## Security Note

**No secrets belong in this repository.**
- Only the Supabase project URL (`https://shtuskajyplhqtjmlnhd.supabase.co`) and the public (publishable) key may appear in `config.js`.
- Never put a service role key, secret key, database password, or user account password in any file in this repository.
- Tokens, passwords, and secret keys are never printed or logged.
- Row Level Security ensures users can only read and mutate their own records.
