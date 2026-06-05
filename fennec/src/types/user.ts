export type UserRole =
  | 'customer'
  | 'support_agent'
  | 'plan_manager'
  | 'finance'
  | 'admin'
  | 'super_admin';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  country?: string;
  phone?: string;
  role: UserRole;
  language: 'en' | 'fr' | 'ar';
  theme: 'light' | 'dark' | 'system';
  emailVerified: boolean;
  createdAt: string;
  status: 'active' | 'suspended';
}
