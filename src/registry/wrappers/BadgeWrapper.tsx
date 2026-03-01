import React from 'react';
import { Badge, type BadgeProps } from '../../components/ui/badge';
import { getDefaultsForType } from '../schema-registry';
import { cn } from '../../lib/utils';
import type { WrappedComponentProps } from '../wrapper-types';

const BadgeWrapper: React.FC<WrappedComponentProps> = ({ props, className, dataOptions }) => {
  const defaults = getDefaultsForType('badge');
  const merged = { ...defaults, ...props };
  const variant = merged.variant as BadgeProps['variant'];

  if (dataOptions && dataOptions.length > 0) {
    const gap = String(merged.gap || 'sm');
    const gapClass = gap === 'xs' ? 'gap-1' : gap === 'md' ? 'gap-3' : gap === 'lg' ? 'gap-4' : 'gap-2';
    return (
      <div className={cn('flex flex-wrap', gapClass, className)}>
        {dataOptions.map((opt) => (
          <Badge key={opt.value} variant={variant}>
            {opt.label}
          </Badge>
        ))}
      </div>
    );
  }

  return (
    <Badge variant={variant} className={className}>
      {String(merged.label || 'Badge')}
    </Badge>
  );
};

export default BadgeWrapper;
