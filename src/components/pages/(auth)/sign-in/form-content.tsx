import { Lock, Mail } from 'lucide-react';
import type { UseFormReturn } from 'react-hook-form';

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';

type LoginFormValues = {
  email: string;
  password: string;
};

interface FormContentProps {
  form: UseFormReturn<LoginFormValues>;
}

export default function FormContent(props: FormContentProps) {
  return (
    <div className="flex flex-col gap-y-5">
      <FormField
        control={props.form.control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <FormLabel>البريد الإلكتروني</FormLabel>
            <FormControl>
              <Input
                prefixIcon={Mail}
                boxSize="xl"
                type="email"
                placeholder="أدخل البريد الإلكتروني"
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={props.form.control}
        name="password"
        render={({ field }) => (
          <FormItem>
            <FormLabel>كلمة المرور</FormLabel>
            <FormControl className="relative">
              <Input
                prefixIcon={Lock}
                boxSize="xl"
                type="password"
                placeholder="أدخل كلمة المرور"
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
