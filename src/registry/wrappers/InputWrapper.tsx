import React, { useState } from 'react';
import { Input } from '../../components/ui/input';
import { getDefaultsForType } from '../schema-registry';
import { resolveIcon } from '../../lib/icon-map';
import { cn } from '../../lib/utils';
import type { WrappedComponentProps } from '../wrapper-types';

const InputWrapper: React.FC<WrappedComponentProps> = ({ props, className, variableValue, onVariableChange }) => {
  const defaults = getDefaultsForType('input');
  const merged = { ...defaults, ...props };
  const Icon = resolveIcon(merged.icon as string);
  const [localValue, setLocalValue] = useState(String(merged.defaultValue || ''));
  const value = onVariableChange && variableValue != null ? String(variableValue) : localValue;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalValue(e.target.value);
    onVariableChange?.(e.target.value);
  };

  const inputProps = {
    type: String(merged.type || 'text'),
    placeholder: String(merged.placeholder || ''),
    disabled: Boolean(merged.disabled),
    value,
    onChange: handleChange,
  };

  if (Icon) {
    return (
      <div className={cn('relative max-w-sm', className)}>
        <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input {...inputProps} className="pl-9" />
      </div>
    );
  }

  return <Input {...inputProps} className={cn('max-w-sm', className)} />;
};

export default InputWrapper;
