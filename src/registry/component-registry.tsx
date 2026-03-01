import React from 'react';
import type { ComponentType, SelectOption } from '../types/component-config';
import type { WrappedComponentProps } from './wrapper-types';

export type { WrappedComponentProps } from './wrapper-types';

const lazyRegistry: Record<
  ComponentType,
  React.LazyExoticComponent<React.FC<WrappedComponentProps>>
> = {
  button: React.lazy(() => import('./wrappers/ButtonWrapper')),
  input: React.lazy(() => import('./wrappers/InputWrapper')),
  textarea: React.lazy(() => import('./wrappers/TextareaWrapper')),
  select: React.lazy(() => import('./wrappers/SelectWrapper')),
  checkbox: React.lazy(() => import('./wrappers/CheckboxWrapper')),
  switch: React.lazy(() => import('./wrappers/SwitchWrapper')),
  radiogroup: React.lazy(() => import('./wrappers/RadioGroupWrapper')),
  slider: React.lazy(() => import('./wrappers/SliderWrapper')),
  toggle: React.lazy(() => import('./wrappers/ToggleWrapper')),
  togglegroup: React.lazy(() => import('./wrappers/ToggleGroupWrapper')),
  badge: React.lazy(() => import('./wrappers/BadgeWrapper')),
  progress: React.lazy(() => import('./wrappers/ProgressWrapper')),
  alert: React.lazy(() => import('./wrappers/AlertWrapper')),
  avatar: React.lazy(() => import('./wrappers/AvatarWrapper')),
  breadcrumb: React.lazy(() => import('./wrappers/BreadcrumbWrapper')),
  calendar: React.lazy(() => import('./wrappers/CalendarWrapper')),
  pagination: React.lazy(() => import('./wrappers/PaginationWrapper')),
  accordion: React.lazy(() => import('./wrappers/AccordionWrapper')),
  tabs: React.lazy(() => import('./wrappers/TabsWrapper')),
};

export function renderComponent(
  type: ComponentType,
  props: Record<string, unknown>,
  className?: string,
  dataOptions?: SelectOption[],
  variableValue?: unknown,
  onVariableChange?: (...values: unknown[]) => void,
  onAction?: () => void | Promise<void>,
): React.ReactElement {
  const Component = lazyRegistry[type];
  return (
    <Component
      props={props}
      className={className}
      dataOptions={dataOptions}
      variableValue={variableValue}
      onVariableChange={onVariableChange}
      onAction={onAction}
    />
  );
}
