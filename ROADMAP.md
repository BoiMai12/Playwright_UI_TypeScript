# Playwright UI Learning Roadmap (OrangeHRM)

> Tick a box by changing `- [ ]` to `- [x]`.
> Tip: with the **Markdown All in One** extension, put the cursor on a line and press `Alt+C` to toggle.

**Progress:** Lesson 0 ☐ · 1 ☐ · 2 ☐ · 3 ☐ · 4 ☐ · 5 ☐ · 6 ☐ · 7 ☐ · 8 ☐ · 9 ☐ · 10 ☐

---

## ✅ Already done
- [x] Config: `baseURL`, timeouts, trace, screenshot
- [x] Separate `.env` files per environment (staging / uat)
- [x] Page Object Model: `LoginPage`
- [x] Custom fixture: `loginPage`
- [x] CI with GitHub Actions

---

## Lesson 0: Warm-up fixes
- [x] Rename `USERNAME`/`PASSWORD` → `HRM_USERNAME`/`HRM_PASSWORD` (Windows already sets `USERNAME`)
- [x ] Remove `slowMo: 1000` from `playwright.config.ts`
- [ x] Remove `console.log` after `use()` in `fixtures/test.fixture.ts`
- [ ] Add npm scripts: `test`, `test:uat` (with `cross-env`), `report`
- [ x] Add `ENV/` to `.gitignore`; use GitHub Secrets in CI
- [x ] Delete `tests/sample.spec.ts`

## Lesson 1: Locators and assertions
**Learn**
- [ ] Locator priority: `getByRole` > `getByLabel`/`getByPlaceholder` > `getByText` > `getByTestId` > CSS/XPath
- [ ] `.filter({ hasText })`, `.filter({ has })`, chaining locators
- [ ] Strict mode vs `nth()` / `first()`
- [ ] Assertions that retry automatically (`toBeVisible`, `toHaveText`, `toHaveCount`, `toHaveURL`)
- [ ] `expect.soft` and `expect.poll`

**Assignment: `tests/dashboard.spec.ts`**
- [ ] Check that the sidebar shows exactly the expected menu items
- [ ] Click **Admin** → check the URL and the "System Users" header
- [ ] Find the `Admin` row in the user table and check its role cell
- [ ] No XPath, no `waitForTimeout`

**Interview**
- [ ] Explain why `await expect(locator).toBeVisible()` beats `expect(await locator.isVisible()).toBe(true)`

## Lesson 2: Reusing the login (auth state)
**Learn**
- [ ] `storageState`
- [ ] Setup project + `dependencies` in the config
- [ ] Starting a test logged out: `test.use({ storageState: { cookies: [], origins: [] } })`

**Assignment**
- [ ] Create `tests/auth.setup.ts` that saves the state to `playwright/.auth/admin.json`
- [ ] Add a `setup` project; make `chromium` depend on it
- [ ] Login tests still start logged out
- [ ] Dashboard tests no longer call `login()`

**Interview**
- [ ] "How do you avoid logging in before every test?"

## Lesson 3: Scaling the Page Object Model
**Learn**
- [ ] `BasePage` pattern
- [ ] Components (UI shared across pages) and composition instead of deep inheritance
- [ ] Rule: tests own the assertions, not page objects

**Assignment**
- [ ] `pages/base.page.ts`
- [ ] `pages/components/sidebar.component.ts`: `navigateTo(menu)`
- [ ] `pages/components/toast.component.ts`: `expectSuccess(message)`
- [ ] `pages/components/table.component.ts`: `getRowByText()`, `getCell()`
- [ ] `pages/dashboard.page.ts`
- [ ] `pages/pim/employee-list.page.ts`
- [ ] `pages/pim/add-employee.page.ts`
- [ ] Register all pages as fixtures in `test.fixture.ts`

**Interview**
- [ ] "Explain your framework structure" (practise saying it out loud)

## Lesson 4: Test data and data-driven tests
**Learn**
- [ ] `@faker-js/faker`
- [ ] Generating tests from an array
- [ ] `test.describe`, `beforeEach`, `afterEach`
- [ ] Tags (`{ tag: '@smoke' }`) and `--grep`
- [ ] `test.skip`, `test.fixme`, `test.slow`, `test.step`

**Assignment**
- [ ] Negative login matrix (empty username, empty password, wrong username, wrong password) from one array
- [ ] Add Employee with faker data → search in Employee List → check the result
- [ ] Tag smoke tests and run `npx playwright test --grep @smoke`

## Lesson 5: Hard UI widgets
**Learn**
- [ ] Custom dropdowns (`.oxd-select-text`)
- [ ] Autocomplete inputs
- [ ] Date pickers
- [ ] File upload: `setInputFiles`
- [ ] Confirm modals and checkboxes
- [ ] iframes and new tabs: `context.waitForEvent('page')`

**Assignment**
- [ ] Admin → Add User: role dropdown + Employee Name autocomplete + status + password → save
- [ ] PIM → Add Employee: upload a profile photo from `test-data/avatar.png`
- [ ] Delete a user and confirm in the modal
- [ ] Reusable helper `selectOxdOption(label, value)`

## Lesson 6: Network and API
**Learn**
- [ ] `request` fixture (`APIRequestContext`)
- [ ] `page.route()` to mock responses
- [ ] `page.waitForResponse()`
- [ ] Combining API setup with UI checks

**Assignment**
- [ ] Create an employee through the API (`POST /web/index.php/api/v2/pim/employees`) → check it in the UI
- [ ] Delete it through the API in `afterEach`
- [ ] Mock an empty employee list → check "No Records Found"
- [ ] Wait for the save API to return 200 instead of waiting for a toast

**Interview**
- [ ] "How do you make UI tests faster and more stable?"

## Lesson 7: Debugging and flaky tests
**Learn**
- [ ] UI mode: `npx playwright test --ui`
- [ ] `--debug` and `page.pause()`
- [ ] `npx playwright codegen <url>`
- [ ] Trace Viewer (each tab: actions, network, console, snapshots)
- [ ] How auto-waiting works (actionability checks)
- [ ] `retries`, `--repeat-each`

**Assignment**
- [ ] Break a locator on purpose → open the trace → note what each tab shows
- [ ] Run `--repeat-each=5 --workers=4` → fix any flaky test → write a short note on the root cause

**Interview**
- [ ] "A test passes locally but fails in CI. What do you do?"

## Lesson 8: Running the suite (parallel runs, browsers, CI)
**Learn**
- [ ] `fullyParallel` and `workers`
- [ ] `--shard`
- [ ] Multiple browsers and mobile `devices[...]`
- [ ] `retries: process.env.CI ? 2 : 0`
- [ ] Multiple reporters: html, list, junit (optional: Allure)

**Assignment**
- [ ] Add Firefox and WebKit projects
- [ ] CI: secrets for credentials, `TEST_ENV`, 2-shard matrix
- [ ] Every test creates its own data, so tests run in any order

## Lesson 9: Visual and accessibility (bonus)
**Learn**
- [ ] `toHaveScreenshot()` with `mask`
- [ ] `toMatchAriaSnapshot()`
- [ ] `@axe-core/playwright`

**Assignment**
- [ ] Visual snapshot of the login page
- [ ] Accessibility scan of the dashboard, reporting serious violations

## Lesson 10: Capstone and mock interview
- [ ] Create an employee through the API
- [ ] Create a login account for them through the UI (Admin → Add User, ESS role)
- [ ] Log out → log in as the new user → check the menu is limited
- [ ] Clean up the data
- [ ] Write `README.md`: framework design, how to run it, how to choose the environment
- [ ] Push to GitHub and link it on your CV

---

## 🎯 Interview checklist (answer each with code from this project)
- [ ] Playwright vs Selenium vs Cypress
- [ ] Browser vs Context vs Page
- [ ] How auto-wait works; why `waitForTimeout` is bad
- [ ] Locator strategy and strict mode
- [ ] Fixtures vs `beforeEach`; `test`-scoped vs `worker`-scoped fixtures
- [ ] `storageState` and the setup project
- [ ] POM design and where assertions belong
- [ ] Flaky tests, retries and traces
- [ ] `page.route` mocking and API + UI tests
- [ ] Parallel runs, test independence and sharding
- [ ] Managing environments and secrets

---

## 📝 Notes / what I learned
<!-- After each lesson, write 3 interview Q&As in your own words here -->
