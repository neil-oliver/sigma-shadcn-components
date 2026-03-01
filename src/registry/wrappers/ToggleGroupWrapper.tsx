import React, { useState } from 'react';
import { ToggleGroup, ToggleGroupItem } from '../../components/ui/toggle-group';
import { getDefaultsForType } from '../schema-registry';
import type { WrappedComponentProps } from '../wrapper-types';
import type { SelectOption } from '../../types/component-config';

const ToggleGroupWrapper: React.FC<WrappedComponentProps> = ({ props, className, dataOptions, variableValue, onVariableChange }) => {
  const defaults = getDefaultsForType('togglegroup');
  const merged = { ...defaults, ...props };
  const manualOptions = (merged.options as SelectOption[]) || [];
  const options = dataOptions && dataOptions.length > 0 ? dataOptions : manualOptions;
  const isMultiple = merged.type === 'multiple';
  const defaultVal = String(merged.defaultValue || '');

  const [localMulti, setLocalMulti] = useState<string[]>(defaultVal ? [defaultVal] : []);
  const [localSingle, setLocalSingle] = useState(defaultVal);

  const items = options.map((opt) => (
    <ToggleGroupItem key={opt.value} value={opt.value} aria-label={opt.label}>
      {opt.label}
    </ToggleGroupItem>
  ));
  const sharedProps = {
    variant: merged.variant as 'default' | 'outline',
    size: merged.size as 'default' | 'sm' | 'lg',
    className,
  };

  if (isMultiple) {
    const multiVal = onVariableChange && variableValue != null
      ? (Array.isArray(variableValue) ? variableValue.map(String) : [String(variableValue)])
      : localMulti;

    return (
      <ToggleGroup
        type="multiple"
        value={multiVal}
        onValueChange={(vals) => { setLocalMulti(vals); onVariableChange?.(vals); }}
        {...sharedProps}
      >
        {items}
      </ToggleGroup>
    );
  }

  const singleVal = onVariableChange && variableValue != null ? String(variableValue) : localSingle;

  return (
    <ToggleGroup
      type="single"
      value={singleVal}
      onValueChange={(val) => { setLocalSingle(val); onVariableChange?.(val); }}
      {...sharedProps}
    >
      {items}
    </ToggleGroup>
  );
};

export default ToggleGroupWrapper;
