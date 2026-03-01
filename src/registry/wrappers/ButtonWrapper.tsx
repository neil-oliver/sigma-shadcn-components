import React from 'react';
import { Button, type ButtonProps } from '../../components/ui/button';
import { getDefaultsForType } from '../schema-registry';
import { resolveIcon } from '../../lib/icon-map';
import { cn } from '../../lib/utils';
import type { WrappedComponentProps } from '../wrapper-types';

const ButtonWrapper: React.FC<WrappedComponentProps> = ({ props, className, onAction }) => {
  const defaults = getDefaultsForType('button');
  const merged = { ...defaults, ...props };
  const Icon = resolveIcon(merged.icon as string);
  const isIconOnly = merged.size === 'icon';
  const position = String(merged.iconPosition || 'left');

  return (
    <Button
      variant={merged.variant as ButtonProps['variant']}
      size={merged.size as ButtonProps['size']}
      disabled={Boolean(merged.disabled)}
      className={cn(Icon && !isIconOnly && 'gap-2', className)}
      onClick={onAction}
    >
      {Icon && position === 'left' && <Icon className="h-4 w-4" />}
      {!isIconOnly && String(merged.children || 'Click me')}
      {Icon && position === 'right' && <Icon className="h-4 w-4" />}
    </Button>
  );
};

export default ButtonWrapper;
