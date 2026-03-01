import React, { useState } from 'react';
import { Toggle } from '../../components/ui/toggle';
import { getDefaultsForType } from '../schema-registry';
import { resolveIcon } from '../../lib/icon-map';
import { cn } from '../../lib/utils';
import type { WrappedComponentProps } from '../wrapper-types';
import { parseBool } from '../wrapper-types';

const ToggleWrapper: React.FC<WrappedComponentProps> = ({ props, className, variableValue, onVariableChange }) => {
  const defaults = getDefaultsForType('toggle');
  const merged = { ...defaults, ...props };
  const Icon = resolveIcon(merged.icon as string);
  const [localPressed, setLocalPressed] = useState(Boolean(merged.defaultPressed));
  const pressed = onVariableChange && variableValue != null ? parseBool(variableValue) : localPressed;

  const handleChange = (next: boolean) => {
    setLocalPressed(next);
    onVariableChange?.(next);
  };

  return (
    <Toggle
      variant={merged.variant as 'default' | 'outline'}
      size={merged.size as 'default' | 'sm' | 'lg'}
      pressed={pressed}
      onPressedChange={handleChange}
      disabled={Boolean(merged.disabled)}
      aria-label={String(merged.label || 'Toggle')}
      className={cn(Icon && 'gap-2', className)}
    >
      {Icon && <Icon className="h-4 w-4" />}
      {String(merged.label || 'Toggle')}
    </Toggle>
  );
};

export default ToggleWrapper;
