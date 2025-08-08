import { Apple, School } from 'lucide-react';

import { AppleLogo, GoogleLogo, MicrosoftLogo } from '@/components/common';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export default function FormHeader() {
  return (
    <div className="flex flex-col gap-y-7 items-center">
      <div className="flex flex-col gap-y-3 items-center">
        <School className="size-15 bg-purple-300/25 rounded-3xl p-3" />
        <h1 className="text-2xl font-bold sm:text-3xl">تسجيل الدخول</h1>
      </div>
      <div className="w-full flex flex-col">
        <div className="grid grid-cols-3 gap-x-3 w-full">
          <Button variant="outline" type="button" size="lg">
            <GoogleLogo />
          </Button>
          <Button variant="outline" type="button" size="lg">
            <MicrosoftLogo />
          </Button>
          <Button variant="outline" type="button" size="lg">
            <AppleLogo />
          </Button>
        </div>
        <Separator label="أو" className="my-7" />
      </div>
    </div>
  );
}
