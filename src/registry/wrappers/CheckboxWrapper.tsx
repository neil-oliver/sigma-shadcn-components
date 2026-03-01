import React, { useId, useState } from 'react';
import { Checkbox } from '../../components/ui/checkbox';
import { Label } from '../../components/ui/label';
import { getDefaultsForType } from '../schema-registry';
import { cn } from '../../lib/utils';
import type { WrappedComponentProps } from '../wrapper-types';
import { parseBool } from '../wrapper-types';

const CheckboxWrapper: React.FC<WrappedComponentProps> = ({ props, className, variableValue, onVariableChange }) => {
  const defaults = getDefaultsForType('checkbox');
  const merged = { ...defaults, ...props };
  const id = useId();
  const [localChecked, setLocalChecked] = useState(Boolean(merged.defaultChecked));
  const checked = onVariableChange && variableValue != null ? parseBool(variableValue) : localChecked;

  const handleChange = (next: boolean | 'indeterminate') => {
    const val = next === true;
    setLocalChecked(val);
    onVariableChange?.(val);
  };

  return (
    <div className={cn('flex items-center space-x-2', className)}>
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={handleChange}
        disabled={Boolean(merged.disabled)}
      />
      <Label htmlFor={id} className="text-sm font-normal">
        {String(merged.label || 'Checkbox')}
      </Label>
    </div>
  );
};

export default CheckboxWrapper;
