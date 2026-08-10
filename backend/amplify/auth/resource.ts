import { defineAuth } from "@aws-amplify/backend";

/**
 * Cognito User Pool for Ātman Yoga staff.
 *
 * Three groups, all staff — there is deliberately no `member` group yet. The
 * member area (/espace-membre/) is still a front-end mock and will bring its
 * own data model when it is built.
 *
 *   - site-admin       Caroline + one break-glass account. Everything, plus
 *                      Cognito user and role management.
 *   - blog-admin       Everything blog-contributor can do, plus editing and
 *                      deleting other authors' posts and any asset.
 *   - blog-contributor Writes, publishes and unpublishes their own posts and
 *                      uploads to the shared asset library.
 *
 * Self-signup is disabled — see the adminCreateUserConfig escape hatch in
 * backend.ts. A CMS must not accept public registrations, and defineAuth does
 * not expose that switch directly.
 *
 * Google federation is intentionally not configured. It was only ever needed
 * for member self-signup, and leaving it out also removes the native/federated
 * account-linking pre-sign-up trigger. To add it later, follow the documented
 * path in the dhc-amplify-gen2 skill (secret() + externalProviders).
 */
export const auth = defineAuth({
  loginWith: {
    email: {
      verificationEmailStyle: "CODE",
      verificationEmailSubject: "Ātman Yoga — votre code de vérification",
      verificationEmailBody: (createCode) =>
        `Bonjour,\n\nVotre code de vérification pour l'espace de rédaction Ātman Yoga est : ${createCode()}\n\nÀ bientôt,\nĀtman Yoga`,
      userInvitation: {
        emailSubject: "Ātman Yoga — accès à l'espace de rédaction",
        emailBody: (user, code) =>
          `Bonjour,\n\nUn accès à l'espace de rédaction du site Ātman Yoga a été créé pour vous.\n\nIdentifiant : ${user()}\nMot de passe provisoire : ${code()}\n\nRendez-vous sur https://atmanyoga.yoga/admin/ pour vous connecter. Il vous sera demandé de choisir un nouveau mot de passe.\n\nĀtman Yoga`,
      },
    },
  },
  groups: ["site-admin", "blog-admin", "blog-contributor"],
  accountRecovery: "EMAIL_ONLY",
});
