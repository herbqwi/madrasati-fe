import { Decorations, FormContent, FormFooter, FormHeader } from '.';

import { Form } from '@/components/ui/form';
import type { useSignIn } from '@/hooks/pages/(auth)/sign-in';

interface FormSectionProps {
  signIn: ReturnType<typeof useSignIn>;
}

export default function FormSection(props: FormSectionProps) {
  return (
    <Form {...props.signIn.form}>
      <div className="relative flex flex-2 items-center justify-center bg-base-background rounded-2xl z-0 p-6 sm:p-8">
        <Decorations />
        <form
          className="w-full max-w-md flex flex-col gap-6"
          onSubmit={props.signIn.form.handleSubmit(props.signIn.onSubmit)}
        >
          <FormHeader signIn={props.signIn} />
          <FormContent signIn={props.signIn} />
          <FormFooter signIn={props.signIn} />
        </form>
      </div>
    </Form>
  );
}
