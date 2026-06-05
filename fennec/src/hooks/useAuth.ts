import { useMutation, useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuthStore } from '../stores/authStore';
import { login, signup, getProfile, updateProfile } from '../services/authService';

export function useLogin() {
  const loginStore = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: login,
    onSuccess: (result) => {
      loginStore(result.user, result.token);
      toast.success('Welcome back!');
      navigate('/dashboard');
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Login failed');
    },
  });
}

export function useSignup() {
  const loginStore = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: signup,
    onSuccess: (result) => {
      if (result.needsConfirmation) {
        toast.success('Check your email to confirm your account!');
        navigate('/login');
        return;
      }
      loginStore(result.user, result.token);
      toast.success('Account created!');
      navigate('/dashboard');
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Signup failed');
    },
  });
}

export function useLogout() {
  const logoutStore = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  return async () => {
    await logoutStore();
    navigate('/');
    toast.success('Logged out');
  };
}

export function useProfile() {
  return useQuery({
    queryKey: ['profile'],
    queryFn: getProfile,
  });
}

export function useUpdateProfile() {
  const updateUser = useAuthStore((s) => s.updateUser);

  return useMutation({
    mutationFn: updateProfile,
    onSuccess: (user) => {
      updateUser(user);
      toast.success('Profile updated');
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Update failed');
    },
  });
}
