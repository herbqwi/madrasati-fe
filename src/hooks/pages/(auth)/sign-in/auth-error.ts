import { useCallback, useEffect, useMemo, useState } from 'react';

import type { APIError } from '@/@types/api';
import type { SignInForm } from '@/schemas/(auth)';
import type { UseFormReturn } from 'react-hook-form';

interface UseAuthErrorProps {
  error: APIError | null;
  form: UseFormReturn<SignInForm>;
}

export default function useAuthError(props: UseAuthErrorProps) {
  const [userErrorActive, setUserErrorActive] = useState(false);
  const [submittedAt, setSubmittedAt] = useState(0);
  const bump = useCallback(() => setSubmittedAt(Date.now()), []);
  const [visibleMessage, setVisibleMessage] = useState<string | null>(null);
  const [isClosed, setIsClosed] = useState(false);

  const incomingMessage = useMemo(() => {
    if (!props.error) return null as string | null;
    return props.error.message;
  }, [props.error]);

  useEffect(() => {
    if (!incomingMessage) return;
    setVisibleMessage(incomingMessage);
    setIsClosed(false);
    bump();
  }, [incomingMessage, bump]);

  const key = useMemo(() => {
    if (!visibleMessage) return null as string | null;
    return `${visibleMessage}-${submittedAt}`;
  }, [visibleMessage, submittedAt]);

  const isUserError = useMemo(() => {
    if (!props.error) return false;
    const status = props.error.status;
    if (status === 400 || status === 401 || status === 403 || status === 422 || !!props.error.code)
      return true;
    if (incomingMessage) {
      const m = incomingMessage.toLowerCase();
      return (
        m.includes('invalid') ||
        m.includes('unauthorized') ||
        m.includes('forbidden') ||
        m.includes('credentials')
      );
    }
    return false;
  }, [props.error, incomingMessage]);

  useEffect(() => {
    if (isUserError) {
      setUserErrorActive(true);
      props.form.setError('citizenshipId', { type: 'server', message: '' });
      props.form.setError('password', { type: 'server', message: '' });
    }
  }, [isUserError, props.form]);

  useEffect(() => {
    if (!userErrorActive) return;
    const subscription = props.form.watch(() => {
      props.form.clearErrors(['citizenshipId', 'password']);
      setUserErrorActive(false);
    });
    return () => subscription.unsubscribe();
  }, [userErrorActive, props.form]);

  return {
    message: visibleMessage,
    key,
    shouldRender: Boolean(visibleMessage) && !isClosed,
    submittedAt,
    disableSubmit: userErrorActive,
    bump,
    close: () => setIsClosed(true)
  };
}
