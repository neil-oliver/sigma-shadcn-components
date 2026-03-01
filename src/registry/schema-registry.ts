import type { RJSFSchema, UiSchema } from '@rjsf/utils';
import type { ComponentType } from '../types/component-config';
import { ICON_NAMES } from '../lib/icon-map';

export interface ComponentSchemaEntry {
  jsonSchema: RJSFSchema;
  uiSchema: UiSchema;
  defaults: Record<string, unknown>;
}

const iconEnum = ['none', ...ICON_NAMES];

const buttonSchema: ComponentSchemaEntry = {
  jsonSchema: {
    type: 'object',
    properties: {
      children: { type: 'string', title: 'Label', default: 'Click me' },
      variant: {
        type: 'string',
        title: 'Variant',
        enum: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
        default: 'default',
      },
      size: {
        type: 'string',
        title: 'Size',
        enum: ['default', 'sm', 'lg', 'icon'],
        default: 'default',
      },
      icon: {
        type: 'string',
        title: 'Icon',
        enum: iconEnum,
        default: 'none',
      },
      iconPosition: {
        type: 'string',
        title: 'Icon Position',
        enum: ['left', 'right'],
        default: 'left',
      },
      disabled: { type: 'boolean', title: 'Disabled', default: false },
    },
  },
  uiSchema: {
    'ui:order': ['children', 'variant', 'size', 'icon', 'iconPosition', 'disabled'],
  },
  defaults: {
    children: 'Click me',
    variant: 'default',
    size: 'default',
    icon: 'none',
    iconPosition: 'left',
    disabled: false,
  },
};

const inputSchema: ComponentSchemaEntry = {
  jsonSchema: {
    type: 'object',
    properties: {
      type: {
        type: 'string',
        title: 'Input Type',
        enum: ['text', 'email', 'password', 'number', 'tel', 'url'],
        default: 'text',
      },
      placeholder: { type: 'string', title: 'Placeholder', default: 'Type here...' },
      defaultValue: { type: 'string', title: 'Default Value', default: '' },
      icon: {
        type: 'string',
        title: 'Leading Icon',
        enum: iconEnum,
        default: 'none',
      },
      disabled: { type: 'boolean', title: 'Disabled', default: false },
    },
  },
  uiSchema: {
    'ui:order': ['type', 'placeholder', 'defaultValue', 'icon', 'disabled'],
  },
  defaults: {
    type: 'text',
    placeholder: 'Type here...',
    defaultValue: '',
    icon: 'none',
    disabled: false,
  },
};

const textareaSchema: ComponentSchemaEntry = {
  jsonSchema: {
    type: 'object',
    properties: {
      placeholder: { type: 'string', title: 'Placeholder', default: 'Enter text...' },
      defaultValue: { type: 'string', title: 'Default Value', default: '' },
      rows: { type: 'integer', title: 'Rows', default: 4, minimum: 1, maximum: 20 },
      disabled: { type: 'boolean', title: 'Disabled', default: false },
    },
  },
  uiSchema: {
    'ui:order': ['placeholder', 'defaultValue', 'rows', 'disabled'],
  },
  defaults: {
    placeholder: 'Enter text...',
    defaultValue: '',
    rows: 4,
    disabled: false,
  },
};

const selectSchema: ComponentSchemaEntry = {
  jsonSchema: {
    type: 'object',
    properties: {
      placeholder: { type: 'string', title: 'Placeholder', default: 'Select an option...' },
      disabled: { type: 'boolean', title: 'Disabled', default: false },
      options: {
        type: 'array',
        title: 'Options',
        items: {
          type: 'object',
          properties: {
            label: { type: 'string', title: 'Label' },
            value: { type: 'string', title: 'Value' },
          },
          required: ['label', 'value'],
        },
        default: [
          { label: 'Option 1', value: 'option-1' },
          { label: 'Option 2', value: 'option-2' },
          { label: 'Option 3', value: 'option-3' },
        ],
      },
    },
  },
  uiSchema: {
    'ui:order': ['placeholder', 'options', 'disabled'],
  },
  defaults: {
    placeholder: 'Select an option...',
    disabled: false,
    options: [
      { label: 'Option 1', value: 'option-1' },
      { label: 'Option 2', value: 'option-2' },
      { label: 'Option 3', value: 'option-3' },
    ],
  },
};

const checkboxSchema: ComponentSchemaEntry = {
  jsonSchema: {
    type: 'object',
    properties: {
      label: { type: 'string', title: 'Label', default: 'Accept terms' },
      defaultChecked: { type: 'boolean', title: 'Default Checked', default: false },
      disabled: { type: 'boolean', title: 'Disabled', default: false },
    },
  },
  uiSchema: {
    'ui:order': ['label', 'defaultChecked', 'disabled'],
  },
  defaults: {
    label: 'Accept terms',
    defaultChecked: false,
    disabled: false,
  },
};

const switchSchema: ComponentSchemaEntry = {
  jsonSchema: {
    type: 'object',
    properties: {
      label: { type: 'string', title: 'Label', default: 'Airplane Mode' },
      defaultChecked: { type: 'boolean', title: 'Default Checked', default: false },
      disabled: { type: 'boolean', title: 'Disabled', default: false },
    },
  },
  uiSchema: {
    'ui:order': ['label', 'defaultChecked', 'disabled'],
  },
  defaults: {
    label: 'Airplane Mode',
    defaultChecked: false,
    disabled: false,
  },
};

const radiogroupSchema: ComponentSchemaEntry = {
  jsonSchema: {
    type: 'object',
    properties: {
      defaultValue: { type: 'string', title: 'Default Value', default: '' },
      orientation: {
        type: 'string',
        title: 'Orientation',
        enum: ['vertical', 'horizontal'],
        default: 'vertical',
      },
      disabled: { type: 'boolean', title: 'Disabled', default: false },
      options: {
        type: 'array',
        title: 'Options',
        items: {
          type: 'object',
          properties: {
            label: { type: 'string', title: 'Label' },
            value: { type: 'string', title: 'Value' },
          },
          required: ['label', 'value'],
        },
        default: [
          { label: 'Option A', value: 'a' },
          { label: 'Option B', value: 'b' },
          { label: 'Option C', value: 'c' },
        ],
      },
    },
  },
  uiSchema: {
    'ui:order': ['defaultValue', 'orientation', 'options', 'disabled'],
  },
  defaults: {
    defaultValue: '',
    orientation: 'vertical',
    disabled: false,
    options: [
      { label: 'Option A', value: 'a' },
      { label: 'Option B', value: 'b' },
      { label: 'Option C', value: 'c' },
    ],
  },
};

const sliderSchema: ComponentSchemaEntry = {
  jsonSchema: {
    type: 'object',
    properties: {
      defaultValue: { type: 'number', title: 'Default Value', default: 50 },
      min: { type: 'number', title: 'Min', default: 0 },
      max: { type: 'number', title: 'Max', default: 100 },
      step: { type: 'number', title: 'Step', default: 1 },
      showValue: { type: 'boolean', title: 'Show Value', default: false },
      disabled: { type: 'boolean', title: 'Disabled', default: false },
    },
  },
  uiSchema: {
    'ui:order': ['defaultValue', 'min', 'max', 'step', 'showValue', 'disabled'],
  },
  defaults: {
    defaultValue: 50,
    min: 0,
    max: 100,
    step: 1,
    showValue: false,
    disabled: false,
  },
};

const toggleSchema: ComponentSchemaEntry = {
  jsonSchema: {
    type: 'object',
    properties: {
      label: { type: 'string', title: 'Label', default: 'Bold' },
      icon: {
        type: 'string',
        title: 'Icon',
        enum: iconEnum,
        default: 'none',
      },
      variant: {
        type: 'string',
        title: 'Variant',
        enum: ['default', 'outline'],
        default: 'default',
      },
      size: {
        type: 'string',
        title: 'Size',
        enum: ['default', 'sm', 'lg'],
        default: 'default',
      },
      defaultPressed: { type: 'boolean', title: 'Default Pressed', default: false },
      disabled: { type: 'boolean', title: 'Disabled', default: false },
    },
  },
  uiSchema: {
    'ui:order': ['label', 'icon', 'variant', 'size', 'defaultPressed', 'disabled'],
  },
  defaults: {
    label: 'Bold',
    icon: 'none',
    variant: 'default',
    size: 'default',
    defaultPressed: false,
    disabled: false,
  },
};

const togglegroupSchema: ComponentSchemaEntry = {
  jsonSchema: {
    type: 'object',
    properties: {
      type: {
        type: 'string',
        title: 'Selection Type',
        enum: ['single', 'multiple'],
        default: 'single',
      },
      defaultValue: { type: 'string', title: 'Default Value', default: 'day' },
      variant: {
        type: 'string',
        title: 'Variant',
        enum: ['default', 'outline'],
        default: 'default',
      },
      size: {
        type: 'string',
        title: 'Size',
        enum: ['default', 'sm', 'lg'],
        default: 'default',
      },
      options: {
        type: 'array',
        title: 'Options',
        items: {
          type: 'object',
          properties: {
            label: { type: 'string', title: 'Label' },
            value: { type: 'string', title: 'Value' },
          },
          required: ['label', 'value'],
        },
        default: [
          { label: 'Day', value: 'day' },
          { label: 'Week', value: 'week' },
          { label: 'Month', value: 'month' },
        ],
      },
    },
  },
  uiSchema: {
    'ui:order': ['type', 'defaultValue', 'variant', 'size', 'options'],
  },
  defaults: {
    type: 'single',
    defaultValue: 'day',
    variant: 'default',
    size: 'default',
    options: [
      { label: 'Day', value: 'day' },
      { label: 'Week', value: 'week' },
      { label: 'Month', value: 'month' },
    ],
  },
};

const badgeSchema: ComponentSchemaEntry = {
  jsonSchema: {
    type: 'object',
    properties: {
      label: { type: 'string', title: 'Fallback Label', default: 'Badge', description: 'Shown when no data source is connected.' },
      variant: {
        type: 'string',
        title: 'Variant',
        enum: ['default', 'secondary', 'destructive', 'outline'],
        default: 'default',
      },
      gap: {
        type: 'string',
        title: 'Gap',
        enum: ['xs', 'sm', 'md', 'lg'],
        default: 'sm',
        description: 'Spacing between badges when a data source is connected.',
      },
    },
  },
  uiSchema: {
    'ui:order': ['variant', 'gap', 'label'],
  },
  defaults: {
    label: 'Badge',
    variant: 'default',
    gap: 'sm',
  },
};

const progressSchema: ComponentSchemaEntry = {
  jsonSchema: {
    type: 'object',
    properties: {
      value: { type: 'number', title: 'Value', default: 60, minimum: 0, maximum: 100 },
      label: { type: 'string', title: 'Label', default: '' },
      showValue: { type: 'boolean', title: 'Show Value', default: false },
    },
  },
  uiSchema: {
    'ui:order': ['value', 'label', 'showValue'],
  },
  defaults: {
    value: 60,
    label: '',
    showValue: false,
  },
};

const alertSchema: ComponentSchemaEntry = {
  jsonSchema: {
    type: 'object',
    properties: {
      title: { type: 'string', title: 'Title', default: 'Heads up!' },
      description: { type: 'string', title: 'Description', default: 'You can add components to your app using the CLI.' },
      variant: {
        type: 'string',
        title: 'Variant',
        enum: ['default', 'destructive'],
        default: 'default',
      },
      icon: {
        type: 'string',
        title: 'Icon',
        enum: iconEnum,
        default: 'none',
      },
    },
  },
  uiSchema: {
    'ui:order': ['title', 'description', 'variant', 'icon'],
  },
  defaults: {
    title: 'Heads up!',
    description: 'You can add components to your app using the CLI.',
    variant: 'default',
    icon: 'none',
  },
};

const avatarSchema: ComponentSchemaEntry = {
  jsonSchema: {
    type: 'object',
    properties: {
      src: { type: 'string', title: 'Image URL', default: '' },
      fallback: { type: 'string', title: 'Fallback Text', default: 'CN' },
      size: {
        type: 'string',
        title: 'Size',
        enum: ['sm', 'md', 'lg'],
        default: 'md',
      },
    },
  },
  uiSchema: {
    'ui:order': ['src', 'fallback', 'size'],
  },
  defaults: {
    src: '',
    fallback: 'CN',
    size: 'md',
  },
};

const breadcrumbSchema: ComponentSchemaEntry = {
  jsonSchema: {
    type: 'object',
    properties: {
      separator: {
        type: 'string',
        title: 'Separator',
        enum: ['chevron', 'slash'],
        default: 'chevron',
      },
      items: {
        type: 'array',
        title: 'Items',
        items: {
          type: 'object',
          properties: {
            label: { type: 'string', title: 'Label' },
            href: { type: 'string', title: 'Href' },
          },
          required: ['label'],
        },
        default: [
          { label: 'Home', href: '#' },
          { label: 'Components', href: '#' },
          { label: 'Breadcrumb', href: '' },
        ],
      },
    },
  },
  uiSchema: {
    'ui:order': ['separator', 'items'],
  },
  defaults: {
    separator: 'chevron',
    items: [
      { label: 'Home', href: '#' },
      { label: 'Components', href: '#' },
      { label: 'Breadcrumb', href: '' },
    ],
  },
};

const calendarSchema: ComponentSchemaEntry = {
  jsonSchema: {
    type: 'object',
    properties: {
      showOutsideDays: { type: 'boolean', title: 'Show Outside Days', default: true },
    },
  },
  uiSchema: {
    'ui:order': ['showOutsideDays'],
  },
  defaults: {
    showOutsideDays: true,
  },
};

const paginationSchema: ComponentSchemaEntry = {
  jsonSchema: {
    type: 'object',
    properties: {
      totalPages: { type: 'integer', title: 'Total Pages', default: 10, minimum: 1 },
      currentPage: { type: 'integer', title: 'Current Page', default: 1, minimum: 1 },
      showPrevNext: { type: 'boolean', title: 'Show Previous / Next', default: true },
    },
  },
  uiSchema: {
    'ui:order': ['totalPages', 'currentPage', 'showPrevNext'],
  },
  defaults: {
    totalPages: 10,
    currentPage: 1,
    showPrevNext: true,
  },
};

const accordionSchema: ComponentSchemaEntry = {
  jsonSchema: {
    type: 'object',
    properties: {
      type: {
        type: 'string',
        title: 'Type',
        enum: ['single', 'multiple'],
        default: 'single',
      },
      collapsible: { type: 'boolean', title: 'Collapsible', default: true },
      items: {
        type: 'array',
        title: 'Items',
        items: {
          type: 'object',
          properties: {
            title: { type: 'string', title: 'Title' },
            content: { type: 'string', title: 'Content' },
          },
          required: ['title', 'content'],
        },
        default: [
          { title: 'Is it accessible?', content: 'Yes. It adheres to the WAI-ARIA design pattern.' },
          { title: 'Is it styled?', content: 'Yes. It comes with default styles that match the other components.' },
          { title: 'Is it animated?', content: 'Yes. It is animated by default, but you can disable it if you prefer.' },
        ],
      },
    },
  },
  uiSchema: {
    'ui:order': ['type', 'collapsible', 'items'],
  },
  defaults: {
    type: 'single',
    collapsible: true,
    items: [
      { title: 'Is it accessible?', content: 'Yes. It adheres to the WAI-ARIA design pattern.' },
      { title: 'Is it styled?', content: 'Yes. It comes with default styles that match the other components.' },
      { title: 'Is it animated?', content: 'Yes. It is animated by default, but you can disable it if you prefer.' },
    ],
  },
};

const tabsSchema: ComponentSchemaEntry = {
  jsonSchema: {
    type: 'object',
    properties: {
      defaultValue: { type: 'string', title: 'Default Tab', default: 'account' },
      tabs: {
        type: 'array',
        title: 'Tabs',
        items: {
          type: 'object',
          properties: {
            value: { type: 'string', title: 'Value' },
            label: { type: 'string', title: 'Label' },
            content: { type: 'string', title: 'Content' },
          },
          required: ['value', 'label', 'content'],
        },
        default: [
          { value: 'account', label: 'Account', content: 'Make changes to your account here.' },
          { value: 'password', label: 'Password', content: 'Change your password here.' },
          { value: 'settings', label: 'Settings', content: 'Manage your settings here.' },
        ],
      },
    },
  },
  uiSchema: {
    'ui:order': ['defaultValue', 'tabs'],
  },
  defaults: {
    defaultValue: 'account',
    tabs: [
      { value: 'account', label: 'Account', content: 'Make changes to your account here.' },
      { value: 'password', label: 'Password', content: 'Change your password here.' },
      { value: 'settings', label: 'Settings', content: 'Manage your settings here.' },
    ],
  },
};

export const schemaRegistry: Record<ComponentType, ComponentSchemaEntry> = {
  button: buttonSchema,
  input: inputSchema,
  textarea: textareaSchema,
  select: selectSchema,
  checkbox: checkboxSchema,
  switch: switchSchema,
  radiogroup: radiogroupSchema,
  slider: sliderSchema,
  toggle: toggleSchema,
  togglegroup: togglegroupSchema,
  badge: badgeSchema,
  progress: progressSchema,
  alert: alertSchema,
  avatar: avatarSchema,
  breadcrumb: breadcrumbSchema,
  calendar: calendarSchema,
  pagination: paginationSchema,
  accordion: accordionSchema,
  tabs: tabsSchema,
};

export function getSchemaForType(type: ComponentType): ComponentSchemaEntry {
  return schemaRegistry[type];
}

export function getDefaultsForType(type: ComponentType): Record<string, unknown> {
  return { ...schemaRegistry[type].defaults };
}
