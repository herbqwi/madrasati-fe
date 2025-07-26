import { GraduationCap } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function AppHeader() {
  const { t } = useTranslation();

  return (
    <>
      <div className="relative h-15 w-full" />
      <div className="bg-base-background border-base-line-light fixed top-0 end-0 start-0 z-50 flex h-15 items-center border-b px-5">
        <div className="flex items-center gap-x-3">
          <GraduationCap className="text-text-secondary size-9 rounded-sm bg-gray-100 p-1.5" />
          <div>
            <p className="font-semibold text-md">مدرستي</p>
          </div>
        </div>
      </div>
    </>
  );
}
