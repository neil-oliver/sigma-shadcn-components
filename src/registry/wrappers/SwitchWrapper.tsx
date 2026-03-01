import React, { useId, useState } from 'react';
import { Switch } from '../../components/ui/switch';
import { Label } from '../../components/ui/label';
import { getDefaultsForType } from '../schema-registry';
import { cn } from '../../lib/utils';
import type { WrappedComponentProps } from '../wrapper-types';
import { parseBool } from '../wrapper-types';

const SwitchWrapper: React.FC<WrappedComponentProps> = ({ props, className, variableValue, onVariableChange }) => {
  const defaults = getDefaultsForType('switch');
  const merged = { ...defaults, ...props };
  const id = useId();
  const [localChecked, setLocalChecked] = useState(Boolean(merged.defaultChecked));
  const checked = onVariableChange && variableValue != null ? parseBool(variableValue) : localChecked;

  const handleChange = (next: boolean) => {
    setLocalChecked(next);
    onVariableChange?.(next);
  };

  return (
    <div className={cn('flex items-center space-x-2', className)}>
      <Switch
        id={id}
        checked={checked}
        onCheckedChange={handleChange}
        disabled={Boolean(merged.disabled)}
      />
      <Label htmlFor={id} className="text-sm font-normal">
        {String(merged.label || 'Switch')}
      </Label>
    </div>
  );
};

export default SwitchWrapper;
