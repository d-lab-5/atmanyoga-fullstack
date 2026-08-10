import { defineBackend } from "@aws-amplify/backend";
import { auth } from "./auth/resource";
import { data } from "./data/resource";
import { storage } from "./storage/resource";

const backend = defineBackend({
  auth,
  data,
  storage,
});

/* ------------------------------------------------------------------------ *
 * Auth hardening — neither switch is exposed by defineAuth.
 * ------------------------------------------------------------------------ */

const { cfnUserPool, cfnIdentityPool } = backend.auth.resources.cfnResources;

// Staff accounts are created by a site-admin. A CMS must never accept public
// registrations, so self-signup is closed at the user-pool level rather than
// merely hidden in the UI.
cfnUserPool.adminCreateUserConfig = {
  allowAdminCreateUserOnly: true,
};

// Nothing in this backend is world-readable: published content is static and
// committed to the repo. Refusing unauthenticated identities removes the guest
// IAM role entirely rather than leaving it present but unused.
cfnIdentityPool.allowUnauthenticatedIdentities = false;

/* ------------------------------------------------------------------------ *
 * Point-in-time recovery. Free up to a 35-day window; neither of these tables
 * holds throwaway data, and a lost draft is a lost afternoon of writing.
 * ------------------------------------------------------------------------ */

for (const table of ["Post", "Asset"] as const) {
  backend.data.resources.cfnResources.amplifyDynamoDbTables[
    table
  ].pointInTimeRecoveryEnabled = true;
}

export default backend;
