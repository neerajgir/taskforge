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