import React from 'react';
import { Calendar } from '../../components/ui/calendar';
import { getDefaultsForType } from '../schema-registry';
import { cn } from '../../lib/utils';
import type { WrappedComponentProps } from '../wrapper-types';

const CalendarWrapper: React.FC<WrappedComponentProps> = ({ props, className }) => {
  const defaults = getDefaultsForType('calendar');
  const merged = { ...defaults, ...props };

  return (
    <Calendar
      mode="single"
      showOutsideDays={Boolean(merged.showOutsideDays)}
      className={cn('rounded-md border', className)}
    />
  );
};

export default CalendarWrapper;
