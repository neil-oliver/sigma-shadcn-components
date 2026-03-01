import React, { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import { getDefaultsForType } from '../schema-registry';
import { cn } from '../../lib/utils';
import type { WrappedComponentProps } from '../wrapper-types';
import type { SelectOption } from '../../types/component-config';

const SelectWrapper: React.FC<WrappedComponentProps> = ({ props, className, dataOptions, variableValue, onVariableChange }) => {
  const defaults = getDefaultsForType('select');
  const merged = { ...defaults, ...props };

  const manualOptions = (merged.options as SelectOption[]) || [];
  const options = dataOptions && dataOptions.length > 0 ? dataOptions : manualOptions;
  const [localValue, setLocalValue] = useState<string | undefined>(undefined);
  const selected = onVariableChange && variableValue != null ? String(variableValue) : localValue;

  const handleChange = (val: string) => {
    setLocalValue(val);
    onVariableChange?.(val);
  };

  return (
    <Select
      disabled={Boolean(merged.disabled)}
      value={selected ?? ''}
      onValueChange={handleChange}
    >
      <SelectTrigger className={cn('max-w-sm', className)}>
        <SelectValue placeholder={String(merged.placeholder || 'Select...')} />
      </SelectTrigger>
      <SelectContent>
        {options.map((opt) => (
          <SelectItem key={opt.value} value={opt.value}>
            {opt.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default SelectWrapper;
