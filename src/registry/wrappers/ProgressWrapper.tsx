import React from 'react';
import { Progress } from '../../components/ui/progress';
import { getDefaultsForType } from '../schema-registry';
import { cn } from '../../lib/utils';
import type { WrappedComponentProps } from '../wrapper-types';

const ProgressWrapper: React.FC<WrappedComponentProps> = ({ props, className, variableValue }) => {
  const defaults = getDefaultsForType('progress');
  const merged = { ...defaults, ...props };
  const varNum = variableValue != null ? Number(variableValue) : NaN;
  const value = Number.isFinite(varNum) ? varNum : (Number(merged.value) || 0);

  return (
    <div className={cn('w-full max-w-sm space-y-2', className)}>
      {String(merged.label || '') && (
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">{String(merged.label || '')}</p>
          {Boolean(merged.showValue) && (
            <span className="text-sm text-muted-foreground">{value}%</span>
          )}
        </div>
      )}
      {!String(merged.label || '') && Boolean(merged.showValue) && (
        <p className="text-right text-sm text-muted-foreground">{value}%</p>
      )}
      <Progress value={value} />
    </div>
  );
};

export default ProgressWrapper;
