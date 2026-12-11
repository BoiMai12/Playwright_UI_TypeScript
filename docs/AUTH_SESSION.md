# Reusing the Login Session Across Tests (Worker-Scoped Storage State)

This project logs in **once per worker** and reuses that session in every test on every page: Dashboard, Admin, PIM and so on. Tests never need to log in themselves.

All the code lives in [`fixtures/test.fixture.ts`](../fixtures/test.fixture.ts).

---

## 1. Why

Logging in before every test is:

- **Slow:** each login takes several seconds of page loads.
- **Flaky:** more steps mean more chances of a timeout.
- **Noisy:** each test should check one thing, such as the sidepanel, not the login form too.

Playwright can save a logged-in browser's cookies and local storage to a JSON file (the **storage state**) and load that file into each new test's browser. The test then starts already logged in.

---

## 2. Key ideas

| Concept | Meaning |
|---|---|
| **Worker** | A separate Node process that runs tests. With `--workers=4`, 4 run in parallel. |
| **Worker-scoped fixture** | Runs **once per worker**, not once per test. Its result is shared by all tests in that worker. |
| **`storageState`** | A built-in Playwright option. Every new browser context loads cookies and storage from this file. |
| **`parallelIndex`** | The worker's slot number (0, 1, 2…). Used to give each worker its own session file. |

For OrangeHRM, the entire session is a single cookie named `orangehrm`.

---

## 3. How it is wired

```ts
export const test = base.extend<MyFixtures, WorkerFixtures>({

    // Every test's browser context loads the file returned by workerStorageState
    storageState: ({ workerStorageState }, use) => use(workerStorageState),

    // Runs ONCE per worker: returns the path to a valid session file
    workerStorageState: [async ({ browser }, use, workerInfo) => {
        ...
    }, { scope: 'worker' }],
});
```

- `storageState` is overridden so it no longer has a fixed value. It now depends on `workerStorageState`.
- `workerStorageState` has `{ scope: 'worker' }`, so its body runs once per worker.
- Session files are stored in `playwright/.auth/worker-<N>.json`. This folder is git-ignored because it holds a live login cookie.

---

## 4. Flow step by step

```
Worker starts
   │
   ▼
Does playwright/.auth/worker-N.json exist?
   │
   ├── YES ─► open dashboard with saved cookies
   │            │
   │            ├── stays on /dashboard ─► session VALID ─► reuse file (no login)
   │            │
   │            └── redirected to /auth/login ─► session EXPIRED ─► delete file ─┐
   │                                                                              │
   └── NO ────────────────────────────────────────────────────────────────────────┤
                                                                                  ▼
                                         open clean page (no cookies)
                                         go to login page
                                         fill username + password, click Login
                                         expect URL /dashboard
                                         save cookies → worker-N.json
                                         close page
                                                  │
                                                  ▼
                       Every test in this worker starts with that session loaded
```

### Watch it happen

The fixture prints each step when `AUTH_DEBUG` is set (PowerShell):

```powershell
$env:TEST_ENV="staging"; $env:AUTH_DEBUG="1"; npx playwright test dashboard.spec.ts --workers=1
```

**First run (no file):**
```
[auth][worker 0] 1. Worker started → session file: ...\playwright\.auth\worker-0.json
[auth][worker 0] 2. No session file → must log in
[auth][worker 0] 5. Opening a clean browser page (no cookies)
[auth][worker 0] 6. On login page: .../auth/login
[auth][worker 0] 7. Submitted credentials for user "Admin"
[auth][worker 0] 8. Login OK → now on .../dashboard/index
[auth][worker 0] 9. Saved session → 1 cookie(s): orangehrm
[auth][worker 0] 10. Login page closed → every test in this worker now starts with this session
```

**Next run (file exists and is valid):**
```
[auth][worker 0] 1. Worker started → session file: ...\worker-0.json
[auth][worker 0] 2. Session file found → checking if it is still valid
[auth][worker 0] 3. Opened dashboard with saved cookies → landed on .../dashboard/index
[auth][worker 0] 4. Session VALID → reusing it, no login needed
```

Delete `playwright\.auth\worker-0.json` to see the full login flow again.

---

## 5. Using it in a new page's tests

Import `test` from the fixture, not from `@playwright/test`, and go straight to the page:

```ts
import { test, expect } from '../fixtures/test.fixture';

test.beforeEach(async ({ page }) => {
    await page.goto('/web/index.php/admin/viewSystemUsers');
    await expect(page).toHaveURL(/admin/);   // proves we are logged in
});

test('admin user list is shown', async ({ page }) => {
    // no login code needed
});
```

> ⚠️ If a spec imports `test` from `@playwright/test`, it skips this fixture and the test starts **logged out**.

---

## 6. Tests that must start logged out

Login tests need a clean browser. Otherwise the login page redirects to the dashboard. Override the storage state with an empty one at the top of the spec:

```ts
// tests/login.spec.ts
test.use({ storageState: { cookies: [], origins: [] } });
```

Because `storageState` gets a fixed value here, `workerStorageState` is not used for this file and no extra login happens.

---

## 7. How many logins happen?

| Situation | Logins |
|---|---|
| First run, 1 worker | 1 |
| First run, 4 workers | 4 (one per worker file) |
| Later runs, session still valid | 0 (only a quick validity check per worker) |
| Session expired on the server | 1 per worker, then reused again |

---

## 8. Pitfalls

| Problem | Cause | Fix |
|---|---|---|
| Tests land on `/auth/login` | Saved session expired (the demo site drops sessions often) | Handled automatically by the validity check. Delete `playwright/.auth/*.json` if unsure. |
| Other tests suddenly logged out | A test clicked **Logout**, which ends the shared session on the server | Give that test a clean state with `test.use({ storageState: { cookies: [], origins: [] } })` and have it log in itself |
| Login fails for every worker | A test changed the Admin password or deleted the user (the public demo can also be reset by others) | Don't modify the login account in tests. Create a separate user to edit. |
| A spec starts logged out | It imports `test` from `@playwright/test` | Import from `../fixtures/test.fixture` |

---

## 9. Alternative: one login for all workers

Playwright also supports a **setup project**: a `auth.setup.ts` file that logs in once and saves `playwright/.auth/user.json`. Every project then sets `storageState: 'playwright/.auth/user.json'` in `playwright.config.ts`.

| | Worker fixture (this project) | Setup project |
|---|---|---|
| Logins on first run | One per worker | Exactly one |
| Checks if session expired | Yes | No (it logs in on every run instead) |
| Can use a different user per worker | Yes | Needs extra setup |
| Shows up in the report as a test | No | Yes (`setup` project) |

The worker fixture fits here because it skips the login completely when the saved session is still valid.
