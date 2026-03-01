import type { ControlType } from './component-config';

export interface SigmaConfig {
  componentType?: string;
  source?: string;
  dataColumn?: string;
  config?: string;
  editMode?: boolean;
  selectedValue?: string;
  onValueSelect?: string;
}

export interface SigmaData {
  [columnName: string]: (string | number | boolean | null)[];
}

/**
 * Shape returned by the Sigma SDK's `useVariable` hook.
 * The SDK does not export this type, so we mirror it here.
 */
export interface WorkbookVariable {
  name?: string;
  defaultValue?: {
    type: ControlType;
    value: unknown;
  };
}
