import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { db } from "./db";
import { sendEmail } from "./email";
import { magicLink } from "better-auth/plugins/magic-link";
import { organization } from "better-auth/plugins/organization";
import { ac, manager, member, owner } from "./permissions";


export const auth = betterAuth({
  appName: "TaskForge",
  database: prismaAdapter(db, { provider: "postgresql" }),
  emailAndPassword: {
    enabled: true,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, url }) => {
      await sendEmail({
        to: user.email,
        subject: "Reset your TaskForge password",
        heading: "Reset your password",
        text: `Hi ${user.name},\n\nClick the link below to choose a new password. It expires in 1 hour.\n\n${url}\n\nIf you didn't ask to reset your password, you can ignore this email.`,
        action: { label: "Choose a new password", url },
      })
    },
  },
  socialProviders: {
    github:{
      clientId: process.env.GITHUB_CLIENT_ID ?? "",
      clientSecret: process.env.GITHUB_CLIENT_SECRET ?? "",
    }
  },
  databaseHooks: {
    user: {
      create: {
        after: async (user) => {
          try {
            await sendEmail({
              to: user.email,
              subject: "Welcome to TaskForge",
              text: [
                `Hi ${user.name || "there"},`,
                "",
                "Your TaskForge account is ready. Create an organization, invite your team, and start planning your first project.",
                "",
                "The TaskForge Team",
              ].join("\n"),
            });
          } catch (error) {
            console.error(
              `Failed to send welcome email to ${user.email}:`,
              error,
            );
          }
        },
      },
    },
  },
  plugins: [
    magicLink({
      disableSignUp: true,
      sendMagicLink: async({email, url})=>{
        await sendEmail({
          to: email,
          subject: 'Your TaskForge sign-in link',
          heading: 'Sign in to TaskForge',
          text: `Click the link below to sign in to TaskForge. It expires in 5 minutes.\n\n${url}\n\nIf you didn't ask for this link, you can ignore this email.`,
          action: { label: "Sign in", url },
        })
      }
    }),
    organization({
      ac,
      roles: {owner, manager, member}
    }),
    nextCookies()
  ],
});
