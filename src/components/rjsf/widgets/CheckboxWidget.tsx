import React from 'react';
import type { WidgetProps } from '@rjsf/utils';
import { Switch } from '../../ui/switch';
import { Label } from '../../ui/label';

const CheckboxWidget: React.FC<WidgetProps> = ({
  id,
  value,
  disabled,
  readonly,
  onChange,
  label,
}) => {
  return (
    <div className="flex items-center space-x-2">
      <Switch
        id={id}
        checked={Boolean(value)}
        onCheckedChange={(checked) => onChange(checked)}
        disabled={disabled || readonly}
      />
      <Label htmlFor={id} className="text-sm font-normal">
        {label}
      </Label>
    </div>
  );
};

export default CheckboxWidget;
