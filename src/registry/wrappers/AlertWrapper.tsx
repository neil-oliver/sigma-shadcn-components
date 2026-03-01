import React from 'react';
import { Alert, AlertTitle, AlertDescription } from '../../components/ui/alert';
import { getDefaultsForType } from '../schema-registry';
import { resolveIcon } from '../../lib/icon-map';
import { cn } from '../../lib/utils';
import type { WrappedComponentProps } from '../wrapper-types';

const AlertWrapper: React.FC<WrappedComponentProps> = ({ props, className }) => {
  const defaults = getDefaultsForType('alert');
  const merged = { ...defaults, ...props };
  const Icon = resolveIcon(merged.icon as string);

  return (
    <Alert variant={merged.variant as 'default' | 'destructive'} className={cn('max-w-md', className)}>
      {Icon && <Icon className="h-4 w-4" />}
      <AlertTitle>{String(merged.title || 'Alert')}</AlertTitle>
      <AlertDescription>{String(merged.description || '')}</AlertDescription>
    </Alert>
  );
};

export default AlertWrapper;
