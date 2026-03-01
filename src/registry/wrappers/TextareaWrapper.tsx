import React, { useState } from 'react';
import { Textarea } from '../../components/ui/textarea';
import { getDefaultsForType } from '../schema-registry';
import { cn } from '../../lib/utils';
import type { WrappedComponentProps } from '../wrapper-types';

const TextareaWrapper: React.FC<WrappedComponentProps> = ({ props, className, variableValue, onVariableChange }) => {
  const defaults = getDefaultsForType('textarea');
  const merged = { ...defaults, ...props };
  const [localValue, setLocalValue] = useState(String(merged.defaultValue || ''));
  const value = onVariableChange && variableValue != null ? String(variableValue) : localValue;

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setLocalValue(e.target.value);
    onVariableChange?.(e.target.value);
  };

  return (
    <Textarea
      placeholder={String(merged.placeholder || '')}
      rows={Number(merged.rows) || 4}
      disabled={Boolean(merged.disabled)}
      className={cn('max-w-sm', className)}
      value={value}
      onChange={handleChange}
    />
  );
};

export default TextareaWrapper;
