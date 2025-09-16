import { apiRequest } from '@/api';
import { type SignInForm, signInSchema } from '@/schemas/(auth)';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import useAuthError from './auth-error';
import { useAuthStore } from '@/stores/auth';

const FORM_DEFAULTS: SignInForm = {
  citizenshipId: '',
  password: '',
  rememberMe: false
};

export default function useSignIn() {
  const {
    accessToken,
    isAuthenticated,
    isLoading,
    setToken,
    checkTokenValidity
  } = useAuthStore();

  const form = useForm<SignInForm>({
    defaultValues: FORM_DEFAULTS,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    resolver: zodResolver(signInSchema)
  });

  const signInMutation = apiRequest.auth.useSignIn();
  const authError = useAuthError({
    error: signInMutation.data?.error ?? null,
    form
  });

  const onSubmit = async (formData: SignInForm) => {
    const { data } = await signInMutation.mutateAsync(formData);

    if (data) {
      setToken(data.accessToken);
    }
  };

  return {
    accessToken,
    isAuthenticated,
    isLoading,
    form,
    signInMutation,
    checkTokenValidity,
    onSubmit,
    authError
  };
}
