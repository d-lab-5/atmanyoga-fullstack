import { defineStorage } from "@aws-amplify/backend";

/**
 * The blog asset library.
 *
 * One shared prefix rather than entity-scoped paths: reuse across contributors
 * is the entire point of a library, so scoping uploads per identity would
 * defeat it.
 *
 * There is no guest or unauthenticated access. Images that reach the public
 * site are committed into packages/web/src/images/blog/ at publish time and
 * served through gatsby-plugin-image, so this bucket never needs public read.
 *
 * Note the storage syntax differs from data: here `allow.groups([...])` is
 * plural and the members are properties, not calls.
 *
 * Each group may appear only ONCE per path — Amplify rejects a group listed in
 * two rules for the same prefix, so the verbs are combined per group rather
 * than layered as read/write then delete.
 */
export const storage = defineStorage({
  name: "atmanyogaStorage",
  access: (allow) => ({
    "blog-assets/*": [
      allow.groups(["site-admin", "blog-admin"]).to(["read", "write", "delete"]),
      // Contributors cannot delete: a shared prefix cannot express "delete only
      // your own", so they archive the Asset record instead and a blog-admin reaps.
      allow.groups(["blog-contributor"]).to(["read", "write"]),
    ],
  }),
});
