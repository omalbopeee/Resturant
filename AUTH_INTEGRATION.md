# Connecting owner login

Only this restaurant project was changed. The website/backend implementation is supplied separately by you.

## Configure

Copy `.env.example` to `.env.local`, set `VITE_AUTH_API_URL` (for example `https://api.example.com/auth`) and `VITE_RESTAURANT_ID`, then restart Vite or rebuild. These Vite variables are public configuration, never secrets. For GitHub Actions, provide the same variables in the build environment. Link your website to `/admin/demo` under the deployed app base path. `/menu/demo` stays public. Existing website login is reused when the API recognizes its session cookie.

There is deliberately no built-in OTP, test code, localStorage login flag, or successful login fallback. With no API configured the dashboard is locked and the login screen explains that login is not connected. OTP emails cannot be sent until the backend exists.

## API contract

All paths below are appended to VITE_AUTH_API_URL. Requests use `credentials: include`, JSON and a 15-second timeout. Responses must be JSON except where 204 is explicitly allowed. Do not return an HTML login redirect.

### POST /otp/request

Request: `{ "email": "owner@example.com", "restaurantId": "demo" }`

Response 200: `{ "challengeId": "opaque-challenge-id" }`

Send a six-digit email code. Use a generic response regardless of whether an email is registered. The browser shows a 60-second resend countdown; the server must enforce its own rate limit. Bind the challenge to the email and restaurant, enforce expiration and attempt limits, store only a hash of the code, and invalidate consumed/replaced codes.

### POST /otp/verify

Request: `{ "challengeId": "opaque-challenge-id", "email": "owner@example.com", "code": "123456", "restaurantId": "demo" }`

On success set the session cookie and return 204 or JSON `{ "ok": true }`. Return 401 for invalid/expired codes, 403 for denied access, and 429 for rate limits. The frontend then calls GET /session; a verify response alone never unlocks the dashboard.

### GET /session

Return 401 for no session. Otherwise return:

```json
{
  "user": { "id": "owner-id", "email": "owner@example.com" },
  "restaurantIds": ["demo"],
  "csrfToken": "session-bound-csrf-token",
  "expiresAt": "2027-01-01T12:00:00Z"
}
```

The frontend requires a future expiry, a CSRF token and membership of the configured restaurant. It rechecks on dashboard entry, window focus and every minute, and locks on expiry or failed revalidation. Return `Cache-Control: no-store`. Backend authorization must derive membership from trusted records, never from the request's restaurantId alone.

### POST /logout

Request JSON `{}` with `X-CSRF-Token` from the session response. Invalidate the server session and clear its cookie. Return 204 or JSON `{ "ok": true }`. Failed logout displays an error and offers retry.

## Hosting and security responsibilities

Use HTTPS, Secure/HttpOnly session cookies, an appropriate SameSite setting, server-side session expiry and Origin/CSRF validation for mutations, including login endpoints. If API and app have different origins, configure CORS with the exact app origin plus `Access-Control-Allow-Credentials: true`, allowed JSON/CSRF headers and OPTIONS handling. Prefer app and API on the same site; browsers may block cross-site cookies. A website login cookie only works here if the auth API receives and recognizes it. Never pass session tokens in dashboard URLs.

The frontend gate is presentation, not a security boundary. This project still stores fictional menu data in localStorage and ships it to visitors. Real menu persistence needs backend endpoints that independently authorize every write for the restaurant. Do not store confidential owner information in the demo data. GitHub Pages hosts static UI only and cannot send OTP emails or run these API endpoints.

## Verification

TypeScript and Vite production build pass. Live OTP delivery, cookies, authorization and end-to-end session behavior require the connected backend and have not been verified against a live service.

Integration checklist: unauthenticated direct dashboard URL shows login; guest menu stays public; wrong/expired code stays locked; valid code plus authorized session opens dashboard; a different restaurant is denied; resend is rate limited server-side; refresh preserves a valid cookie session; expiry and revoked sessions lock access; logout invalidates the cookie; failed logout shows retry feedback.
