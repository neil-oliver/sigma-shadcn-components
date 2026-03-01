import React, { useState } from 'react';
import { RadioGroup, RadioGroupItem } from '../../components/ui/radio-group';
import { Label } from '../../components/ui/label';
import { getDefaultsForType } from '../schema-registry';
import { cn } from '../../lib/utils';
import type { WrappedComponentProps } from '../wrapper-types';
import type { SelectOption } from '../../types/component-config';

const RadioGroupWrapper: React.FC<WrappedComponentProps> = ({ props, className, dataOptions, variableValue, onVariableChange }) => {
  const defaults = getDefaultsForType('radiogroup');
  const merged = { ...defaults, ...props };

  const manualOptions = (merged.options as SelectOption[]) || [];
  const options = dataOptions && dataOptions.length > 0 ? dataOptions : manualOptions;
  const isHorizontal = merged.orientation === 'horizontal';
  const [localValue, setLocalValue] = useState(String(merged.defaultValue || ''));
  const selected = onVariableChange && variableValue != null ? String(variableValue) : localValue;

  const handleChange = (val: string) => {
    setLocalValue(val);
    onVariableChange?.(val);
  };

  return (
    <RadioGroup
      value={selected}
      onValueChange={handleChange}
      disabled={Boolean(merged.disabled)}
      className={cn(isHorizontal && 'flex flex-row gap-4', className)}
    >
      {options.map((opt) => (
        <div key={opt.value} className="flex items-center space-x-2">
          <RadioGroupItem value={opt.value} id={`radio-${opt.value}`} />
          <Label htmlFor={`radio-${opt.value}`} className="text-sm font-normal">
            {opt.label}
          </Label>
        </div>
      ))}
    </RadioGroup>
  );
};

export default RadioGroupWrapper;
