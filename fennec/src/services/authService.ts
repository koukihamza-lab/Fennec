import { supabase } from '../lib/supabase';
import type { User } from '../types/user';

interface LoginRequest {
  email: string;
  password: string;
}

interface SignupRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

interface AuthResult {
  user: User;
  token: string;
  needsConfirmation?: boolean;
}

function mapProfile(profile: Record<string, unknown>): User {
  const p = profile as Record<string, unknown>;
  return {
    id: p.id as string,
    email: p.email as string,
    firstName: (p.first_name as string) || '',
    lastName: (p.last_name as string) || '',
    avatar: (p.avatar_url as string) || undefined,
    country: (p.country as string) || undefined,
    phone: (p.phone as string) || undefined,
    role: (p.role as User['role']) || 'customer',
    language: (p.language as User['language']) || 'en',
    theme: (p.theme as User['theme']) || 'system',
    emailVerified: (p.email_verified as boolean) || false,
    createdAt: p.created_at as string,
    status: (p.status as User['status']) || 'active',
  };
}

async function fetchProfile(userId: string): Promise<User | null> {
  const { data } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  return data ? mapProfile(data as unknown as Record<string, unknown>) : null;
}

export async function login(data: LoginRequest): Promise<AuthResult> {
  const { data: authData, error } = await supabase.auth.signInWithPassword({
    email: data.email,
    password: data.password,
  });
  if (error || !authData.user) throw error || new Error('Login failed');

  const profile = await fetchProfile(authData.user.id);
  const user = profile || {
    id: authData.user.id,
    email: authData.user.email!,
    firstName: '',
    lastName: '',
    role: 'customer' as const,
    language: 'en' as const,
    theme: 'system' as const,
    emailVerified: authData.user.email_confirmed_at != null,
    createdAt: authData.user.created_at,
    status: 'active' as const,
  };

  return { user, token: authData.session.access_token };
}

export async function signup(data: SignupRequest): Promise<AuthResult> {
  const { data: authData, error } = await supabase.auth.signUp({
    email: data.email,
    password: data.password,
    options: {
      data: { firstName: data.firstName, lastName: data.lastName },
    },
  });
  if (error || !authData.user) throw error || new Error('Signup failed');

  if (authData.session) {
    const profile = await fetchProfile(authData.user.id);
    return {
      user: profile || {
        id: authData.user.id,
        email: authData.user.email!,
        firstName: data.firstName,
        lastName: data.lastName,
        role: 'customer',
        language: 'en',
        theme: 'system',
        emailVerified: false,
        createdAt: new Date().toISOString(),
        status: 'active',
      },
      token: authData.session.access_token,
    };
  }

  return {
    user: {
      id: authData.user.id,
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      role: 'customer',
      language: 'en',
      theme: 'system',
      emailVerified: false,
      createdAt: new Date().toISOString(),
      status: 'active',
    },
    token: '',
    needsConfirmation: true,
  };
}

export async function getProfile(): Promise<User> {
  const { data: { user: authUser }, error: authError } = await supabase.auth.getUser();
  if (authError || !authUser) throw authError || new Error('Not authenticated');

  const profile = await fetchProfile(authUser.id);
  if (profile) return profile;

  return {
    id: authUser.id,
    email: authUser.email!,
    firstName: '',
    lastName: '',
    role: 'customer',
    language: 'en',
    theme: 'system',
    emailVerified: authUser.email_confirmed_at != null,
    createdAt: authUser.created_at,
    status: 'active',
  };
}

export async function updateProfile(data: Partial<User>): Promise<User> {
  const { data: { user: authUser }, error: authError } = await supabase.auth.getUser();
  if (authError || !authUser) throw authError || new Error('Not authenticated');

  const dbData: Record<string, string | null | undefined> = {};
  if (data.firstName !== undefined) dbData.first_name = data.firstName;
  if (data.lastName !== undefined) dbData.last_name = data.lastName;
  if (data.phone !== undefined) dbData.phone = data.phone;
  if (data.country !== undefined) dbData.country = data.country;
  if (data.language !== undefined) dbData.language = data.language;
  if (data.theme !== undefined) dbData.theme = data.theme;
  if (data.avatar !== undefined) dbData.avatar_url = data.avatar;
  dbData.updated_at = new Date().toISOString();

  const { data: updated, error } = await supabase
    .from('profiles')
    .update(dbData as never)
    .eq('id', authUser.id)
    .select()
    .single();
  if (error) throw error;

  return mapProfile(updated as unknown as Record<string, unknown>);
}
