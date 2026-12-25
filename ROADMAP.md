# Playwright UI Learning Roadmap (OrangeHRM)

> Tick a box by changing `- [ ]` to `- [x]`.
> Tip: with the **Markdown All in One** extension, put the cursor on a line and press `Alt+C` to toggle.
> Legend: ☐ not started · ◐ in progress · ☑ done
> Last progress check: 2026-12-18 (compared against the code on branch `UpdateEmployeeDetail`)

**Progress:** Lesson 0 ◐ · 1 ◐ · 2 ☑ · 3 ◐ · 4 ◐ · 5 ◐ · 6 ☐ · 7 ☐ · 8 ☐ · 9 ☐ · 10 ☐
**Design patterns track:** DP1 POM ☐ · DP2 Fixtures ☐ · DP3 Data-driven ◐ · DP4 Capstone ☐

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
  - [ ] Also rename them in `ENV/.env.uat` (it still uses `USERNAME`/`PASSWORD`)
- [x] Remove `slowMo: 1000` from `playwright.config.ts`
- [x] Remove `console.log` after `use()` in `fixtures/test.fixture.ts`
- [ ] Add npm scripts: `test`, `test:uat` (with `cross-env`), `report`
- [x] Add `ENV/` to `.gitignore`
- [ ] Use GitHub Secrets in CI (`BASE_URL`, `HRM_USERNAME`, `HRM_PASSWORD` as `env:` in `playwright.yml`; without them CI has no `BASE_URL` because `ENV/` is not committed)
- [x] Delete `tests/sample.spec.ts`

## Lesson 1: Locators and assertions
**Learn**
- [x] Locator priority: `getByRole` > `getByLabel`/`getByPlaceholder` > `getByText` > `getByTestId` > CSS/XPath
- [x] `.filter({ hasText })`, `.filter({ has })`, chaining locators
- [x] Strict mode vs `nth()` / `first()`
- [x] Assertions that retry automatically (`toBeVisible`, `toHaveText`, `toHaveCount`, `toHaveURL`)
- [ ] `expect.soft` and `expect.poll`

**Assignment: `tests/dashboard.spec.ts`**
- [x] Check that the sidebar shows exactly the expected menu items
- [ ] Click **Admin** → check the URL and the "System Users" header (URL ✓, header not checked yet)
- [ ] Find the `Admin` row in the user table and check its role cell
- [x] No XPath, no `waitForTimeout`

**Interview**
- [ ] Explain why `await expect(locator).toBeVisible()` beats `expect(await locator.isVisible()).toBe(true)`

## Lesson 2: Reusing the login (auth state)
**Learn**
- [x] `storageState`
- [x] Setup project + `dependencies` in the config
- [x] Starting a test logged out: `test.use({ storageState: { cookies: [], origins: [] } })`

**Assignment**
- [x] Create `tests/auth.setup.ts` that saves the state to `playwright/.auth/admin.json` (saved as `user.json`, and it reuses the session while it is still valid)
- [x] Add a `setup` project; make `chromium` depend on it
- [x] Login tests still start logged out
- [x] Dashboard tests no longer call `login()`

**Interview**
- [ ] "How do you avoid logging in before every test?"

## Lesson 3: Scaling the Page Object Model
**Learn**
- [ ] `BasePage` pattern
- [ ] Components (UI shared across pages) and composition instead of deep inheritance
- [ ] Rule: tests own the assertions, not page objects

**Assignment**
- [ ] `pages/base.page.ts`
- [ ] `pages/components/sidebar.component.ts`: `navigateTo(menu)` (◐ `pages/SideMenu.ts` has it, but it is not in `components/` and is not used yet)
- [ ] `pages/components/toast.component.ts`: `expectSuccess(message)`
- [ ] `pages/components/table.component.ts`: `getRowByText()`, `getCell()`
- [x] `pages/dashboard.page.ts`
- [ ] `pages/pim/employee-list.page.ts` (◐ exists as `pages/employeeList.page.ts`; move it to `pim/`)
- [ ] `pages/pim/add-employee.page.ts` (◐ exists as `pages/addEmployee.page.ts`; move it to `pim/`)
- [ ] Register all pages as fixtures in `test.fixture.ts` (◐ all except `SideMenu`)

**Interview**
- [ ] "Explain your framework structure" (practise saying it out loud)

## Lesson 4: Test data and data-driven tests
**Learn**
- [ ] `@faker-js/faker`
- [ ] Generating tests from an array
- [x] `test.describe`, `beforeEach`, `afterEach`
- [ ] Tags (`{ tag: '@smoke' }`) and `--grep`
- [ ] `test.skip`, `test.fixme`, `test.slow`, `test.step`

**Assignment**
- [ ] Negative login matrix (empty username, empty password, wrong username, wrong password) from one array
- [ ] Add Employee with faker data → search in Employee List → check the result
- [ ] Tag smoke tests and run `npx playwright test --grep @smoke`

## Lesson 5: Hard UI widgets
**Learn**
- [x] Custom dropdowns (`.oxd-select-text`)
- [ ] Autocomplete inputs
- [x] Date pickers (typed into the input in `fillDate()`)
- [x] File upload: `setInputFiles`
- [ ] Confirm modals and checkboxes (◐ confirm modal done in `deleteEmployeeById()`; checkboxes not yet)
- [ ] iframes and new tabs: `context.waitForEvent('page')`

**Assignment**
- [ ] Admin → Add User: role dropdown + Employee Name autocomplete + status + password → save
- [ ] PIM → Add Employee: upload a profile photo from `test-data/avatar.png`
- [ ] Delete a user and confirm in the modal
- [ ] Reusable helper `selectOxdOption(label, value)` (◐ `selectedDropdown()` in `employeeDetails.page.ts`; move it to a shared component in DP1)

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

# 🧱 Design patterns track: POM · Fixtures · Data-driven
> Goes deeper than Lessons 3 and 4. Do them in this order: **DP1 → DP2 → DP3** (fixtures need clean page objects; data-driven tests need fixtures to create and clean up data).
> Each pattern has 3 steps: **Learn** the idea → **Refactor** existing code → **Build** something new. Finish each one by explaining it out loud in 2 minutes.

## DP1: Page Object Model (about 1 week)
**Learn**
- [ ] One class per page or component: locators and actions live there; tests read like plain steps
- [ ] Composition over inheritance: shared UI (sidebar, toast, table, dropdown) is a *component* that pages hold
- [ ] Where assertions belong: tests verify results; page objects only *wait for readiness*. Pick one rule
- [ ] Locator methods (`item(name)`) vs fixed locators (`readonly saveBtn`); typed names (`type ButtonName = ...`)

**Refactor: problems already in the code**
- [ ] P1: `successToast()`, `PLACEHOLDERS` and `button()` are copied across pages (`employeeDetails.page.ts`, `employeeList.page.ts`, `addEmployee.page.ts`)
- [ ] P2: two classes handle the sidebar: `SideMenu.ts` (imported but unused) and `dashboard.page.ts`
- [ ] P3: `EmployeeDetailsPage.navigateAddEmployee()` belongs to another page
- [ ] P4: `pages/timeRandom.ts` is a utility, not a page, and `randomEmployeeId` also exists in `test-data/utils.ts`
- [ ] P5: `expectCustomField()` checks the **Nationality** dropdown for the blood type
- [ ] P6: selector `'.div.oxd-file-div'` has a stray `.`, so it matches nothing
- [ ] P7: `EmployeeListPage.button()` takes an `exact` parameter that it never uses

**Assignment**
- [ ] `pages/components/`: `toast.component.ts`, `sidebar.component.ts` (merges P2), `oxd-select.component.ts` (move `dropdown`/`selectedDropdown` here), `table.component.ts` (`rowByText`, `cell(row, col)`)
- [ ] `pages/base.page.ts` with only `page`, `toast` and `sidebar`. Write one paragraph on why BasePage should stay small
- [ ] Move utilities from `pages/` to `utils/`; fix P3, P5, P6 and P7
- [ ] Choose the assertion rule (`updatePersonalDetails()` currently asserts the toast inside the page object) and apply it to every page
- [ ] Build `pages/admin/addUser.page.ts` from existing components only (almost no new locator code)

**Done when**
- [ ] No duplicate locator remains in `pages/`; every spec reads like plain steps

**Interview**
- [ ] "Should page objects contain assertions?" Explain the rule you chose
- [ ] "Explain your framework structure"

## DP2: Fixtures (about 1 week)
**Learn**
- [ ] `test.extend<T>()`: code before `use()` is setup, code after it is teardown
- [ ] Fixtures vs `beforeEach`/`afterEach`: lazy (only run when a test asks), composable, teardown always runs
- [ ] Test-scoped vs worker-scoped (`{ scope: 'worker' }`); `auto: true` fixtures
- [ ] Option fixtures (`[value, { option: true }]`) with `test.use()`
- [ ] `mergeTests()` to split fixtures across files

**Refactor: problems already in the code**
- [ ] F1: both `describe` blocks in `tests/addEmployee.spec.ts` repeat "create employee → delete in afterEach" with a shared `let employeeId`
- [ ] F2: `test.describe('...', async () =>`: describe callbacks must not be `async`
- [ ] F3: the attachment test uses `detail`, which is never defined, so the file won't compile
- [ ] F4: `console.log('coookie', ...)` left in hooks and tests

**Assignment**
- [ ] ⭐ `createdEmployee` fixture: creates an employee, gives `{ id, data }` to the test, deletes it after `use()`. Remove every `beforeEach`/`afterEach` from `addEmployee.spec.ts`
- [ ] Split into `fixtures/pages.fixture.ts` + `fixtures/data.fixture.ts`, combined with `mergeTests` in `fixtures/index.ts`
- [ ] Worker-scoped `testRunId` (e.g. `W1-ab3`) added to every employee name; run with `--workers=4` and check the names in the UI
- [ ] Option fixture `employeeOverrides` → `test.use({ employeeOverrides: { middleName: '' } })`
- [ ] `auto` fixture: when a test fails, attach a screenshot and the employee ID with `testInfo.attach`
- [ ] Fix F2, F3 and F4

**Done when**
- [ ] Specs have no `let` variables for shared state
- [ ] A failing test still cleans up its data (test it with a `throw` before the assertion)

**Interview**
- [ ] "Why fixtures instead of `beforeEach`?" Show the before/after of `addEmployee.spec.ts`
- [ ] "When would you use a worker-scoped fixture?"

## DP3: Data-driven testing (about 1 week)
**Learn**
- [x] Builder/factory with overrides: `buildEmployee({ lastName: 'X' })` (already used here)
- [ ] Parameterized tests: `for (const c of cases) test(\`... ${c.name}\`, ...)`; test titles must be unique
- [ ] Data sources: TS arrays → JSON → CSV, and when each one makes sense
- [ ] Test design: equivalence partitioning, boundary values, negative cases
- [ ] `@faker-js/faker` with a seed so a failing run can be reproduced
- [ ] Tags (`@smoke`, `@regression`) and `--grep`

**Assignment**
- [ ] Negative matrix: loop over `invalidPersonalDetails` (`test-data/employee.invalid.ts`, unused today); fill → save → assert the error under that field. Add a page method `fieldError(label)`
- [ ] Boundary matrix: loop over `boundaryNames`; save works and the value survives `reload()`
- [ ] Login matrix from `test-data/login.cases.json` (empty user, empty password, wrong user, wrong password, whitespace, case sensitivity)
- [ ] CSV source: `test-data/nationality.csv` + small parser `utils/csv.ts`, one test per row
- [ ] Faker: replace `uid()` names with faker data; seed from `process.env.SEED`; print the seed when a test fails and reproduce it with `SEED=...`
- [ ] Bug: `TEST_DATA_DIR` in `test-data/utils.ts` uses `'../../test-data/Images'`, which points outside the project. It should be `'Images'` relative to `__dirname`
- [ ] Tag one case per matrix `@smoke` and run `npx playwright test --grep @smoke`

**Done when**
- [ ] Adding a new test case means adding **one line of data** and no new test code

**Interview**
- [ ] "How do you keep data-driven tests independent in parallel runs?" (unique data, `testRunId`, fixture teardown)

## DP4: Patterns capstone
- [ ] "Admin creates an ESS user for a new employee → log in as that user → check the limited menu"
  - [ ] POM: built from components
  - [ ] Fixtures: `createdEmployee` + a new `createdUser` with teardown
  - [ ] Data-driven: role matrix `[{ role: 'ESS', menu: [...] }, { role: 'Admin', menu: [...] }]`

---

## 🔧 Review feedback (2026-12-04)
Fix these before ticking off Lesson 1.

**Bugs: tests that cannot pass or that check nothing**
- [x] `pages/dashboard.page.ts` `searchMenuItem()`: calls `this.searchMenuItem.fill('')` (the method itself). Use `this.searchTextbox.fill(name)`
- [x] `clearSearchBox()` is used in the specs but missing from `DashboardPage`
- [ ] `menuTexts` selector `'.oxd-text--span oxd-main-menu-item--name'` is missing a `.` before `oxd-main-menu-item--name`, so it matches nothing
- [x] Missing `await` before `expect(locator)...` in the icon/text, search and clear-search tests. Without `await` the assertion never runs and the test passes anyway
- [x] `expect(menuItems.count()).toBeGreaterThan(1)`: `count()` returns a Promise, and searching `adm` gives **1** item. Use `await expect(menuItems).toHaveCount(1)`
- [x] `not.toHaveText('abcdef')` after `toHaveCount(0)` adds nothing; remove it

**Cleanup**
- [x] `tests/dashboardClaude.spec.ts` duplicates `tests/dashboard.spec.ts`, so every test runs twice. Delete one of them
- [ ] Remove `console.log` from the tests (`login.spec.ts`, the menu-count test, and the new cookie logs in `dashboard.spec.ts` / `addEmployee.spec.ts`)
- [ ] Typo `/bi-chevron-lef/` → `/bi-chevron-left/` in the toggle test
- [ ] `expectMenuItemActive()` puts assertions inside the page object (see the Lesson 3 rule) and nothing calls it. Remove it or move it into the test
- [ ] Remove unused `page` parameters from the test signatures
- [ ] `login.spec.ts` "login failed": prefer a scoped locator (`getByRole('alert')` or the `.oxd-alert` text) over a page-wide `getByText`

**Environment**
- [ ] On 2026-12-04 the whole suite failed locally: all 18 tests timed out on `getByPlaceholder('Username')`, so the login page never rendered. Check whether the demo site was down or slow (open the trace or screenshot), then decide whether `navigate()` needs `await expect(this.usernameInput).toBeVisible()` or a longer timeout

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
