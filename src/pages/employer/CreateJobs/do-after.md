# Create Job — restore ID verification gate

The **Submit For Approval** flow used to require `id_verification_status === "success"` from `GET /profile/get-profile/` (via `useGetProfileQuery` + `refetchProfile()`). That check was disabled so employers can submit jobs without verified ID.

## What to restore

In `index.jsx`, replace `handleSubmitForApproval` with the gated version:

1. Call `await refetchProfile()` at the start of submit.
2. If `refetchProfile()` returns an error, log it and **return** (do not submit).
3. Read `result.data?.id_verification_status`.
4. If it is **not** `"success"`, call `setShowVerifyModal(true)` and **return**.
5. Otherwise proceed with the existing branch:
   - If `person.id` (edit mode): `handleEditSubmit`
   - Else: `handleSubmit`

## Reference implementation (copy-paste shape)

```javascript
const handleSubmitForApproval = async (values, formikHelpers) => {
  const result = await refetchProfile();
  if (result.error) {
    console.error("Profile refetch error:", result.error);
    return;
  }
  const verificationStatus = result.data?.id_verification_status;
  if (verificationStatus !== "success") {
    setShowVerifyModal(true);
    return;
  }
  if (person.id) {
    await handleEditSubmit(values, formikHelpers);
  } else {
    await handleSubmit(values, formikHelpers);
  }
};
```

## Dependencies to keep

- `showVerifyModal` state and `<VerifyIdentityModal … />` at the bottom of the same file must remain for the gate to work.
- `refetchProfile` from `useGetProfileQuery()` is already used in `useEffect` on mount; the gate also needs it on submit so status is fresh.

## QA after restore

- Unverified employer: **Submit For Approval** should open the verification modal and **not** call create/update job.
- Verified employer (`id_verification_status === "success"`): submit should behave as today (API + success overlay).
