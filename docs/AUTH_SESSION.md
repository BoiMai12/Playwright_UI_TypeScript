# Reusing the Login Session Across Tests

This project logs in **at most once per run** and shares that session with every test. Tests never log in themselves.

| File | Job |
|---|---|
| [`tests/auth.setup.ts`](../tests/auth.setup.ts) | Decides whether to log in, and saves the session |
| `playwright/.auth/user.json` | The saved session (git-ignored, because it holds a live login cookie) |
| [`playwright.config.ts`](../playwright.config.ts) | Runs setup first, then loads `user.json` into every test |

---

## 1. Flow

```
npx playwright test
   │
   ▼
"setup" project runs auth.setup.ts
   │
   ├── user.json missing or empty ───────────► LOGIN ─► save user.json ─┐
   │                                                                    │
   └── user.json has a session ─► open dashboard with it                │
          │                                                             │
          ├── stays on /dashboard ─► ALIVE ─► no login ─────────────────┤
          │                                                             │
          └── sent to /auth/login ─► EXPIRED ─► LOGIN ─► save user.json ┤
                                                                        ▼
                             "chromium" project: every test starts logged in
```

The session is one cookie named `orangehrm`. It has no expiry date (`expires: -1`), so the file cannot show whether it is still alive. Only the server knows, which is why setup opens the dashboard to check.

---

## 2. How it is wired

```ts
// playwright.config.ts
projects: [
  { name: 'setup', testMatch: /.*\.setup\.ts/ },
  {
    name: 'chromium',
    use: { storageState: STORAGE_STATE },  // load user.json into every test
    dependencies: ['setup'],               // run setup first
  },
]
```

---

## 3. Watch it happen

```powershell
$env:TEST_ENV="staging"; $env:AUTH_DEBUG="1"; npx playwright test dashboard.spec.ts
```

| `user.json` | Output | Logins |
|---|---|---|
| Missing or empty | `No data in user.json -> login` | 1 |
| Session alive | `Session alive -> reuse it, no login` | 0 |
| Session expired | `Session expired -> login again` | 1 |

Setup always appears as a test in the report, even when it does not log in.

---

## 4. Tests that must start logged out

Override the session with an empty one at the top of the spec:

```ts
// tests/login.spec.ts
test.use({ storageState: { cookies: [], origins: [] } });
```

---

## 5. Pitfalls

| Problem | Cause | Fix |
|---|---|---|
| Other tests are suddenly logged out | A test clicked **Logout**, which ends the shared session on the server | Start that test logged out (section 4) and have it log in itself |
| Tests land on `/auth/login` mid-run | The session expired after setup had checked it | Run again; setup will log in |
| Setup login fails | The Admin password was changed or the demo site was reset | Don't modify the login account in tests |
