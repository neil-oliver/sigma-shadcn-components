import React from 'react';
import type { WidgetProps } from '@rjsf/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../ui/select';

const SelectWidget: React.FC<WidgetProps> = ({
  id,
  value,
  disabled,
  readonly,
  onChange,
  options,
  placeholder,
}) => {
  const enumOptions = options?.enumOptions ?? [];

  return (
    <Select
      value={value ?? ''}
      onValueChange={(val) => onChange(val)}
      disabled={disabled || readonly}
    >
      <SelectTrigger id={id}>
        <SelectValue placeholder={placeholder || 'Select...'} />
      </SelectTrigger>
      <SelectContent>
        {enumOptions.map((opt: any) => (
          <SelectItem key={String(opt.value)} value={String(opt.value)}>
            {String(opt.label)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default SelectWidget;
