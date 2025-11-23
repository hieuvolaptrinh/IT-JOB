import { z } from "zod";

export const LoginFormSchema = z.object({
  email: z.string().email({ message: "Email không hợp lệ" }),
  password: z.string().min(6, { message: "Mật khẩu ít nhất 6 ký tự" }),
});

export type LoginFormData = z.infer<typeof LoginFormSchema>;
