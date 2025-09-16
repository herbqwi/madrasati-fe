import { useState } from 'react';

import type { BaseIconProps } from '@/@types/lucide-icons';
import { Eye, EyeOff } from 'lucide-react';

import { Input } from '@/components/ui/input';
import { useTranslation } from 'react-i18next';

interface PasswordInputProps extends React.ComponentProps<'input'> {
  icon?: React.ComponentType<BaseIconProps>;
  onIconClick?: () => void;
  iconAriaLabel?: string;
  forceRtl?: boolean;
  boxSize?: 'sm' | 'default' | 'lg' | 'xl' | 'xxl' | 'icon';
}

export default function PasswordInput(props: PasswordInputProps) {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((v) => !v);
  };

  const inputProps = {
    ...props,
    type: showPassword ? 'text' : 'password',
    icon: props.icon,
    onIconClick: props.onIconClick,
    iconAriaLabel: props.iconAriaLabel,
    suffixIcon: showPassword ? EyeOff : Eye,
    onSuffixClick: togglePasswordVisibility,
    suffixAriaLabel: t('common.password.toggle'),
    forceRtl: true
  };

  return <Input {...inputProps} />;
}
