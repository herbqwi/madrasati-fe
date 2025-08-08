import { createFileRoute } from '@tanstack/react-router';

import { SignInPage } from '@/pages/(auth)';

export const Route = createFileRoute('/(auth)/sign-in')({
  component: SignInPage,
  staticData: {
    isAuthRoute: true
  }
});
