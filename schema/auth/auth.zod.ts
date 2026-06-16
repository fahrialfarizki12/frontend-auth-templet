import { z } from "zod";

/**
 * Register
 */
export const RegisterZodSchema = z
  .object({
    email: z.email("Email tidak valid").nonempty("Email tidak boleh kosong"),
    username: z.string().nonempty("Username tidak boleh kosong"),
    password: z
      .string()
      .min(8, "Password minimal 8 karakter")
      .nonempty("Password tidak boleh kosong"),
    confirmPassword: z.string().nonempty("Password tidak boleh kosong"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Konfirmasi password tidak sesuai",
    path: ["confirmPassword"],
  });

export const LoginZodSchema = z.object({
  email: z.email("Email tidak valid").nonempty("Email tidak boleh kosong"),
  password: z
    .string()
    .min(8, "Password minimal 8 karakter")
    .nonempty("Password tidak boleh kosong"),
});

export const VerifyOTPSchema = z.object({
  otp: z
    .string()
    .nonempty("OTP tidak boleh kosong")
    .min(4, "OTP minimal 4 karakter"),
});

//untuk forgot-password kita menggunakana shcema resend, karena sama sama memerlukan field email saja
export const ResendOtpSchema = z.object({
  email: z.email("Email tidak valid").nonempty("Email tidak boleh kosong"),
});

export const ResetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password minimal 8 karakter")
      .nonempty("Password tidak boleh kosong"),
    confirmPassword: z.string().nonempty("Password tidak boleh kosong"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Konfirmasi password tidak sesuai",
    path: ["confirmPassword"],
  });

export type LoginZodSchema = z.infer<typeof LoginZodSchema>;
export type RegisterZodSchema = z.infer<typeof RegisterZodSchema>;
export type VerifyOTPSchema = z.infer<typeof VerifyOTPSchema>;
export type ResendOtpSchema = z.infer<typeof ResendOtpSchema>;
export type ResetPasswordSchema = z.infer<typeof ResetPasswordSchema>;
