import { email, z } from "zod";

export const signUpSchema = z.object({
    name: z.string().trim().min(1, 'Enter your name'),
    email: z.email('Enter a valid email address'),
    password: z.string().min(8, 'Use at least 8 characters'),
});

export const loginSchema = z.object({
    email: z.email('Enter a valid email address'),
    password: z.string().min(8, 'Enter your password'),
});

export const magicLinkSchema = z.object({
    email: z.email('Enter a valid email address'),
});

export const forgotPasswordSchema = z.object({
  email: z.email("Enter a valid email address"),
})

export const resetPasswordSchema = z.object({
  token: z.string().min(1, "This reset link is invalid. Ask for a new one."),
  password: z.string().min(8, "Use at least 8 characters"),
})

export const acceptInviteSchema = z.object({
  password: z.string().min(8, "Use at least 8 characters"),
})