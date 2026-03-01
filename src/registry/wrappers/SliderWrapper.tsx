import React, { useState } from 'react';
import { Slider } from '../../components/ui/slider';
import { getDefaultsForType } from '../schema-registry';
import { cn } from '../../lib/utils';
import type { WrappedComponentProps } from '../wrapper-types';

const SliderWrapper: React.FC<WrappedComponentProps> = ({ props, className, variableValue, onVariableChange }) => {
  const defaults = getDefaultsForType('slider');
  const merged = { ...defaults, ...props };
  const fallback = Number(merged.defaultValue) || 50;
  const [localValue, setLocalValue] = useState(fallback);
  const parsed = variableValue != null ? Number(variableValue) : NaN;
  const value = onVariableChange && Number.isFinite(parsed) ? parsed : localValue;

  const handleChange = (vals: number[]) => {
    setLocalValue(vals[0]);
    onVariableChange?.(vals[0]);
  };

  return (
    <div className={cn('w-full max-w-sm space-y-2', className)}>
      <Slider
        value={[value]}
        onValueChange={handleChange}
        min={Number(merged.min) || 0}
        max={Number(merged.max) || 100}
        step={Number(merged.step) || 1}
        disabled={Boolean(merged.disabled)}
      />
      {Boolean(merged.showValue) && (
        <p className="text-center text-sm text-muted-foreground">{value}</p>
      )}
    </div>
  );
};

export default SliderWrapper;
