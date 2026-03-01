export const COMPONENT_TYPES = [
  'button',
  'input',
  'textarea',
  'select',
  'checkbox',
  'switch',
  'radiogroup',
  'slider',
  'toggle',
  'togglegroup',
  'badge',
  'progress',
  'alert',
  'avatar',
  'breadcrumb',
  'calendar',
  'pagination',
  'accordion',
  'tabs',
] as const;

export type ComponentType = typeof COMPONENT_TYPES[number];

export const DATA_BOUND_TYPES: ComponentType[] = ['select', 'radiogroup', 'togglegroup', 'badge'];
export const INTERACTIVE_TYPES: ComponentType[] = [
  'select', 'radiogroup', 'checkbox', 'switch', 'slider',
  'input', 'textarea', 'toggle', 'togglegroup', 'progress', 'pagination', 'tabs',
];
export const ACTION_TYPES: ComponentType[] = ['button'];

// Sigma ControlType — mirrors the SDK's type literal union
export type ControlType =
  | 'boolean'
  | 'date'
  | 'number'
  | 'text'
  | 'text-list'
  | 'number-list'
  | 'date-list'
  | 'number-range'
  | 'date-range';

/**
 * Maps each interactive component to the Sigma variable types it can meaningfully
 * consume. Used both to restrict the editor-panel variable picker (allowedTypes)
 * and to detect mismatches at runtime.
 */
export const VARIABLE_ALLOWED_TYPES: Partial<Record<ComponentType, ControlType[]>> = {
  checkbox:    ['boolean'],
  switch:      ['boolean'],
  toggle:      ['boolean'],
  slider:      ['number'],
  progress:    ['number'],
  pagination:  ['number'],
  select:      ['text'],
  radiogroup:  ['text'],
  input:       ['text'],
  textarea:    ['text'],
  // togglegroup can be single- or multi-select depending on its props
  togglegroup: ['text', 'text-list'],
  tabs:        ['text'],
};

export interface ComponentStyle {
  className?: string;
}

export interface ComponentConfig {
  version: 1;
  type: ComponentType;
  props: Record<string, unknown>;
  style?: ComponentStyle;
}

export interface SelectOption {
  label: string;
  value: string;
}

export function createDefaultConfig(type: ComponentType = 'button'): ComponentConfig {
  return {
    version: 1,
    type,
    props: {},
    style: {},
  };
}

export function isValidComponentConfig(value: unknown): value is ComponentConfig {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  return (
    obj.version === 1 &&
    typeof obj.type === 'string' &&
    COMPONENT_TYPES.includes(obj.type as ComponentType) &&
    typeof obj.props === 'object' &&
    obj.props !== null &&
    !Array.isArray(obj.props)
  );
}
