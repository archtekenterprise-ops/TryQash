# Sprint 3 Setup - Developer 1 (Frontend) Tasks

## ✅ Completed Work

### 1. Earning Types, API Client & Activity Hook (S3-05, S3-06, S3-07)
Created the frontend data layer and reusable state management for Surveys and Offerwalls:

#### Added in Code:
- **`src/types/earning.ts`**: Strict TypeScript interfaces and types for Sprint 3:
  - `AccountStatus` (`pending`, `active`, `suspended`, `banned`)
  - `EarningServiceType` (`survey`, `offerwall`)
  - `RewardDisplayStatus` (`pending`, `approved`, `rejected`, `reversed`)
  - `EarningActivity`, `LaunchSessionResponse`, `RewardLedgerItem`, and `RewardsSummary`
- **`src/services/earningApi.ts`**: API client matching the Frontend ↔ Backend contract, with an optional local mock mode controlled by `NEXT_PUBLIC_USE_MOCK_EARNINGS`:
  - `getActivities(service)` → `GET /api/earnings/:service/activities`
  - `createLaunchSession(service, activityId)` → `POST /api/earnings/:service/launch`
  - `getHistory(params)` → `GET /api/earnings/history`
  - `getSummary()` → `GET /api/earnings/summary`
- **`src/hooks/useEarningActivities.ts`**: Client hook handling activity loading (`loading`, `empty`, `unavailable`, `error` states), launch session creation (`external_url` and `iframe` modes), and Sprint 2 activation gating for `pending` accounts.

---

### 2. Surveys & Offerwalls Opportunities UI (S3-05, S3-06, S3-07)
Integrated Sprint 3 provider opportunities into the existing earning service pages without breaking existing `affiliates` and `referrals` views:

#### Added / Updated in Code:
- **`src/components/earning/provider-opportunities-panel.tsx`**: New component rendered inside the *Opportunities* card for `surveys` and `offerwalls`:
  - Displays available provider activities, reward points, loading skeletons, unavailable/empty states, and error banners with retry support
  - Preserves `<ParticipationAction />` activation prompt flow when `accountStatus === "pending"`
  - Launches verified sessions (`external_url` in new tab or embedded `iframe`) for `active` accounts with zero client-side reward crediting
- **`src/components/earning/earning-service-page.tsx`**: Connected `ProviderOpportunitiesPanel` for `surveys` and `offerwalls` while keeping `affiliates` and `referrals` intact.
- **`src/app/surveys/page.tsx` & `src/app/offerwalls/page.tsx`**: Verified server-side account gating via `loadVerifiedAccountState(params)`.

---

### 3. Earnings History & Reward Ledger View (S3-10)
Extended the existing earnings history page to display server-verified survey and offerwall reward records:

#### Updated in Code:
- **`src/components/account/earnings-history-view.tsx`**:
  - Added summary cards strictly separating **Confirmed Points** (`approved`) from **Pending Verification** (`pending`)
  - Added service filter tabs (`All`, `Surveys`, `Offerwalls`) and manual refresh button
  - Added `LedgerStatusBadge` supporting `approved`, `pending`, `rejected`, and `reversed` statuses
  - Kept existing `<ActivitySection activity={activity} />` intact

---

### 4. Database Schema Fix & API Contract Documentation (S3-03, S3-04)
- **`src/db/schema.ts`**: Fixed Drizzle ORM foreign key reference syntax (`references(() => authUsers.id, ...)` using `pgSchema("auth")`) so `npm run build` passes cleanly.
- **`Referrago_Sprint_3_Contrat_API_Frontend_Backend.docx`**: Formalized the API contract (endpoints, JSON payloads, HTTP `401`/`403`/`503` error codes, and Supabase table alignment checks) for Developer 2.

---

## 📋 Remaining Tasks (Developer 1 & Integration)

### Task S3-03 / S3-04: Backend API & Database Alignment
**Status**: ⚠️ WAITING ON BACKEND (Developer 2)

**What needs to be confirmed:**
1. Confirm the 4 API endpoint paths (`/api/earnings/:service/activities`, `/api/earnings/:service/launch`, `/api/earnings/history`, `/api/earnings/summary`).
2. Confirm the priority providers selected (`CPX Research` / `BitLabs` for Surveys, `AdGem` / `AdGate` / `Lootably` for Offerwalls) and their launch mode (`external_url` or `iframe`).
3. Confirm Supabase column alignment (`profiles.status` vs `profiles.account_status`, `activation_payments` vs `payments`).

---

### Task S3-12: End-to-End Testing & Sprint Demo Preparation
**Status**: ⚠️ IN PROGRESS - Local mock ready, live backend testing pending

**What to do:**
1. **Local Frontend Verification (with `NEXT_PUBLIC_USE_MOCK_EARNINGS=true` in `.env.local`)**:
   - Verify `/surveys` and `/offerwalls` render cleanly for both `pending` and `active` accounts
   - Verify `pending` users trigger the Sprint 2 activation prompt and cannot launch activities
   - Verify `/earnings-history` filters (`All`, `Surveys`, `Offerwalls`) and separates `Confirmed Points` from `Pending Verification`
2. **Live Backend Integration (once Developer 2 delivers endpoints)**:
   - Set `NEXT_PUBLIC_USE_MOCK_EARNINGS=false` in `.env.local`
   - Test `active` user launch session creation
   - Verify callback-credited ledger items appear in `/earnings-history`
   - Run regression checks on login, dashboard, activation flow, and referrals

**Acceptance Criteria:**
- `npm run build` completes with zero TypeScript or bundling errors
- `pending` users cannot bypass activation to start activities
- `active` users can launch surveys/offerwalls and view server-verified ledger records
- No mock flags or secrets are committed to Git

---

## 🔧 Next Steps

### Immediate (Today):
1. Save `SPRINT3_SETUP.md` at the root of the repository (`tryqash/SPRINT3_SETUP.md`)
2. Ensure `NEXT_PUBLIC_USE_MOCK_EARNINGS=true` is only in `.env.local` (gitignored)
3. Push all Sprint 3 frontend changes to a dedicated feature branch (`feat/sprint3-surveys-offerwalls-ledger`)
4. Share the API contract document with Developer 2

### Before Sprint 3 End:
1. Switch `NEXT_PUBLIC_USE_MOCK_EARNINGS=false` and test against live backend routes
2. Run the full Section 14 demo checklist with Developer 2 and CTO
3. Open Pull Request into the main branch

---

## 📊 Sprint 3 Progress Summary

| Task | Owner | Status |
|------|-------|--------|
| S3-01: Confirm rules & providers | CTO + Dev 2 | ⚠️ Pending |
| S3-02: Provider setup & secrets | Dev 2 | ⚠️ In progress |
| S3-03: Reward ledger schema | Dev 2 | ⚠️ Pending |
| S3-04: Activity session tracking | Dev 2 | ⚠️ Pending |
| S3-05: Active-only launch protection | Dev 1 + Dev 2 | ✅ Frontend complete / Backend pending |
| S3-06: Survey provider integration | Dev 1 + Dev 2 | ✅ Frontend complete / Backend pending |
| S3-07: Offerwall provider integration | Dev 1 + Dev 2 | ✅ Frontend complete / Backend pending |
| S3-08: Authenticated callback verification | Dev 2 | ⚠️ Pending |
| S3-09: Duplicate & reversal handling | Dev 2 | ⚠️ Pending |
| S3-10: User earnings history view | Dev 1 + Dev 2 | ✅ Frontend complete / Backend pending |
| S3-11: Admin review & monitoring | Dev 2 | ⚠️ Pending |
| S3-12: End-to-end testing & demo | All | ⚠️ In progress |

---

## ⚠️ Blockers

1. **Backend Endpoints (`/api/earnings/*`)**: Live integration and callback testing depend on Developer 2 implementing the 4 API routes defined in the API contract.
2. **Database Column Naming**: Alignment needed between `profiles.status` (`account-route-server.ts`) and `profiles.account_status` (SasPay webhook).
3. **Provider Selection**: Confirmation needed on which survey and offerwall providers are active for demo testing.

---

## 📝 Notes

- `src/app/rewards` (if created earlier) should not be committed; `/earnings-history` (`src/app/earnings-history/page.tsx`) is the official route wired into `Sidebar` and `EarningsHistoryView`.
- Never commit `.env.local` or enable `NEXT_PUBLIC_USE_MOCK_EARNINGS=true` in production environments.
- No currency conversion (XAF) or unverified client-side reward calculation is performed in the UI.