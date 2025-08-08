'use client';

import { useAuth0 } from '@auth0/auth0-react';
import { useNavigate } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';

import FormContent from './form-content';
import FormFooter from './form-footer';
import FormHeader from './form-header';
import { Form } from '@/components/ui/form';

type LoginFormValues = {
  email: string;
  password: string;
};

export default function LoginForm() {
  const form = useForm<LoginFormValues>({
    defaultValues: { email: '', password: '' },
    mode: 'onTouched'
  });
  const { loginWithRedirect } = useAuth0();

  const navigate = useNavigate();

  const onSubmit = async (data: LoginFormValues) => {
    try {
      await loginWithRedirect({
        authorizationParams: {
          prompt: 'login',
          screen_hint: 'signup',
          email: data.email
        }
      });
      navigate({ to: '/' });
    } catch (err: unknown) {
      form.setError('password', {
        type: 'server',
        message:
          err instanceof Error ? err.message : 'An unknown error occurred'
      });
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="bg-background flex min-h-screen w-full
                   flex-col items-center justify-center sm:px-4"
      >
        <div className="flex flex-col w-full sm:max-w-sm">
          <FormHeader />
          <FormContent form={form} />
          <FormFooter />
        </div>
      </form>
    </Form>
  );
}
