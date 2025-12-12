import { z } from "zod";

export const RegisterFormSchema = z.object({
  fullName: z.string().min(2, { message: "Họ tên ít nhất 2 ký tự" }),
  email: z.string().email({ message: "Email không hợp lệ" }),
  phone: z
    .string()
    .min(10, { message: "Số điện thoại không hợp lệ" })
    .max(15, { message: "Số điện thoại quá dài" }),
  password: z.string().min(6, { message: "Mật khẩu ít nhất 6 ký tự" }),
  gender: z.enum(["male", "female", "other"], { 
    message: "Vui lòng chọn giới tính" 
  }),
  dateOfBirth: z.string().min(1, { message: "Vui lòng chọn ngày sinh" }),
});

export type RegisterFormData = z.infer<typeof RegisterFormSchema>;
