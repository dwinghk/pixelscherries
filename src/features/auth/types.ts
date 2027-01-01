import { z } from "zod";

export const roleSchema = z.enum(["super_admin", "shop_admin", "staff"]);
export type Role = z.infer<typeof roleSchema>;

export const userStatusSchema = z.enum(["active", "invited", "disabled"]);
export type UserStatus = z.infer<typeof userStatusSchema>;

export const userSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  email: z.string().email(),
  role: roleSchema,
  status: userStatusSchema,
  businessId: z.string().min(1).nullable(),
  businessName: z.string().min(1).nullable(),
  /** Therapist profile id for staff logins; null for accounts without a schedule. */
  staffId: z.string().min(1).nullable(),
});

export type User = z.infer<typeof userSchema>;
