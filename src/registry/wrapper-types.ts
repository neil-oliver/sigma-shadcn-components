import type { SelectOption } from '../types/component-config';

export interface WrappedComponentProps {
  props: Record<string, unknown>;
  className?: string;
  dataOptions?: SelectOption[];
  variableValue?: unknown;
  onVariableChange?: (...values: unknown[]) => void;
  /** Fires the workbook action-trigger wired to this plugin element. */
  onAction?: () => void | Promise<void>;
}

export function parseBool(val: unknown): boolean {
  if (typeof val === 'boolean') return val;
  if (typeof val === 'string') return val === 'true';
  return false;
}
