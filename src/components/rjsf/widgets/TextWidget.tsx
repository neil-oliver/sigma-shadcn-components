import React from 'react';
import type { WidgetProps } from '@rjsf/utils';
import { Input } from '../../ui/input';

const TextWidget: React.FC<WidgetProps> = ({
  id,
  value,
  required,
  disabled,
  readonly,
  onChange,
  onBlur,
  onFocus,
  placeholder,
  schema,
}) => {
  const inputType = schema.type === 'integer' || schema.type === 'number' ? 'number' : 'text';

  return (
    <Input
      id={id}
      type={inputType}
      value={value ?? ''}
      required={required}
      disabled={disabled || readonly}
      placeholder={placeholder}
      onChange={(e) => {
        const val = e.target.value;
        if (inputType === 'number') {
          onChange(val === '' ? undefined : Number(val));
        } else {
          onChange(val);
        }
      }}
      onBlur={() => onBlur?.(id, value)}
      onFocus={() => onFocus?.(id, value)}
    />
  );
};

export default TextWidget;
