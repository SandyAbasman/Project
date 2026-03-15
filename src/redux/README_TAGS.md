# RTK Query: providesTags & invalidatesTags

## What they do

### providesTags (used on **queries**)
- **Where:** On `builder.query()` endpoints only.
- **Purpose:** Labels the **cached result** of that query with one or more tags.
- **Effect:** When this query runs, RTK Query stores its result in the cache and associates it with the given tags (e.g. `["bulkLabour"]` or `[{ type: "bulkLabour", id }]`). Later, when any **mutation** invalidates that tag, **all cache entries that provided that tag** are marked stale and will refetch when a component subscribes to them.

**Example:** `getBulkLabourRequests` uses `providesTags: ["bulkLabour"]`. So its cached list is “tagged” as bulkLabour data. When `createBulkLabourRequest` (a mutation) runs and uses `invalidatesTags: ["bulkLabour"]`, that list’s cache is invalidated and will refetch when the bulk labour page is open.

### invalidatesTags (used on **mutations**)
- **Where:** On `builder.mutation()` endpoints only.
- **Purpose:** Marks cached data as **stale** so it refetches.
- **Effect:** After the mutation succeeds, RTK Query finds every cache entry that **provided** any of the given tags and marks them invalid. Subscribed queries then refetch (according to your refetch settings).

**Example:** `createJob` uses `invalidatesTags: ["jobs"]`. So after creating a job, any query that **provides** the tag `"jobs"` (e.g. job list, job item) will be invalidated and refetch when used.

## Rules

1. **Queries** → use **providesTags** (they “provide” cache entries that can be invalidated).
2. **Mutations** → use **invalidatesTags** (they “invalidate” cache entries so they refetch).
3. **Tag names** must be listed in the API’s `tagTypes` (e.g. `tagTypes: ["jobs", "bulkLabour"]`).
4. **Spelling/case** must match: if a mutation invalidates `"Jobs"`, then queries must provide `"Jobs"` (same in `tagTypes`).

## Common mistakes

- Putting **invalidatesTags** on a **query** → wrong. Queries don’t invalidate; they should use **providesTags**.
- Putting **providesTags** on a **mutation** → unnecessary; mutations use **invalidatesTags**.
- Invalidating a tag that no query provides → no cache is invalidated, data can stay stale.
- Using a tag that isn’t in **tagTypes** → can cause warnings or unexpected behavior.

---

## Audit fixes applied

1. **Queries using invalidatesTags (wrong)** – Switched to **providesTags**:
   - **employerSlice:** `getJobApplication`, `getUserProfile`, `makePaymentForJob`, `getJobItem` → now `providesTags: ["jobs"]`.
   - **adminSlice:** `getDashboardStats`, `getDashboardGraph` → now `providesTags: ["Dashboard"]`.
   - **employeeSlice:** `saveEmployeeJobs` → now `providesTags: ["jobs"]`.
   - **profileSlice:** `getNotifications` → now `providesTags: ["profile"]`.

2. **adminSlice tagTypes:** Added `"user"` (was used by mutations but missing from `tagTypes`).

3. **adminSlice tag case:** `getAllAdminJobs` used `invalidatesTags: ["jobs"]` while `tagTypes` has `"Jobs"`; updated to `invalidatesTags: ["Jobs"]`.
