# Sigma shadcn Components Plugin

A Sigma Computing plugin that provides a library of configurable shadcn/ui components — buttons, inputs, selects, sliders, calendars, and more — embeddable directly in Sigma workbooks with full variable binding and action trigger support.

## Disclaimer

This repository is provided **as-is** as a starting point and source of inspiration for customers building their own Sigma plugins. Please be aware of the following:

- **No Warranty**: This code is provided without any warranty, express or implied. Use at your own risk.
- **Subject to Change**: We reserve the right to modify, update, or remove any part of this codebase at any time without prior notice.
- **No Support Guarantees**: Bug reports and feature requests are welcome, but we make no commitments regarding response times or whether issues will be addressed.
- **Not Production-Ready**: This template is intended as a foundation for your own development. You are responsible for testing, securing, and maintaining any code you build on top of it.
- **Self-Hosting Required**: While we use Netlify to host our internal deployments and previews, customers must host their own plugins independently. **Do not use our deploy preview URLs**—they are for internal development only and may change or become unavailable without notice.

By using this repository, you acknowledge and accept these terms.

## Features

- **18 shadcn/ui Components**: Button, Input, Textarea, Select, Checkbox, Switch, Radio Group, Slider, Toggle, Toggle Group, Badge, Progress, Alert, Avatar, Breadcrumb, Calendar, Pagination, Accordion
- **Visual Designer**: In-plugin form editor (powered by RJSF) for configuring component props without writing JSON
- **Variable Binding**: Two-way binding to Sigma workbook variables for interactive filtering and state
- **Data-Bound Components**: Populate Select, Radio Group, Toggle Group, and Badge options from a Sigma data source column
- **Action Triggers**: Wire Sigma workbook actions to button and other interactive components
- **Optimized Viewer Performance**: Designer and each component wrapper are code-split and lazy-loaded — the viewer only downloads the code it needs
- **TypeScript**: Full type safety throughout
- **Tailwind CSS + Radix UI**: Accessible, themeable components

## Getting Started

1. **Clone this repository**
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start development server**:
   ```bash
   npm start
   ```
4. **Build for production**:
   ```bash
   npm run build
   ```
5. **Type checking**:
   ```bash
   npm run type-check
   ```
6. **Linting**:
   ```bash
   npm run lint
   ```
7. **Clean cache**:
   ```bash
   npm run clean
   ```

## Plugin Configuration

Each plugin instance is configured via the Sigma editor panel:

- **Component Type**: Dropdown to select which shadcn/ui component to render
- **Data Source / Data Column**: Connect a Sigma element column to populate options (Select, Radio Group, Toggle Group, Badge)
- **Variable**: Bind a Sigma workbook variable for two-way state sync
- **On Click Action**: Wire a Sigma action trigger (Button and other action components)
- **Settings JSON**: Raw JSON config (managed automatically by the Designer)
- **Edit Mode**: Toggle to open the visual Designer for the component

## File Structure

```
src/
├── App.tsx                          # Main plugin entry — Sigma hooks, routing between Designer and Renderer
├── index.tsx                        # React root
├── index.css                        # Tailwind base styles + CSS variables
├── components/
│   ├── designer/
│   │   ├── Designer.tsx             # Visual prop editor (RJSF form + live preview)
│   │   └── ComponentPreview.tsx     # Live preview pane inside the Designer
│   ├── renderer/
│   │   └── ComponentRenderer.tsx    # View-mode renderer
│   ├── rjsf/                        # Custom RJSF templates and widgets (shadcn-styled)
│   └── ui/                          # shadcn/ui component primitives
├── registry/
│   ├── component-registry.tsx       # Lazy registry mapping ComponentType → wrapper chunk
│   ├── schema-registry.ts           # JSON schemas and default props per component type
│   ├── wrapper-types.ts             # Shared WrappedComponentProps interface
│   └── wrappers/                    # One file per component wrapper (lazy-loaded)
│       ├── ButtonWrapper.tsx
│       ├── InputWrapper.tsx
│       └── ...                      # 18 wrappers total
├── types/
│   ├── component-config.ts          # ComponentType, ComponentConfig, and related types
│   └── sigma.ts                     # SigmaConfig, SigmaData types
└── lib/
    ├── utils.ts                     # cn() utility
    ├── icon-map.ts                  # Lucide icon resolver (lazy-loaded with wrappers)
    └── icon-names.ts                # Static icon name list (used by schema-registry, no icon code)
```

## Dependencies

- **React 18**: UI framework
- **TypeScript**: Type safety and developer experience
- **@sigmacomputing/plugin**: Sigma plugin SDK
- **shadcn/ui + Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first styling
- **Lucide React**: Icons
- **@rjsf/core + @rjsf/validator-ajv8**: JSON Schema form engine (Designer only, lazy-loaded)
- **react-day-picker + date-fns**: Calendar component (lazy-loaded with CalendarWrapper)

## Performance Architecture

The viewer bundle is aggressively code-split to minimize initial load time:

- The **Designer** (RJSF + AJV8, ~130 KB gzipped) is lazy-loaded and only fetched when `editMode` is enabled
- Each of the **18 component wrappers** is a separate chunk loaded on demand — viewing a Button never loads Calendar's `react-day-picker` or Accordion's Radix package
- The **icon map** (50+ Lucide icons) is bundled with its wrapper chunks, not the main bundle
- Initial viewer payload: **~54 KB gzipped** (React + Sigma SDK + app shell)

## Development Tips

1. **Test in Sigma**: Use the development server URL as your plugin URL in a Sigma workbook
2. **Adding a new component**: Add a wrapper in `src/registry/wrappers/`, register it in `component-registry.tsx`, add its schema and defaults to `schema-registry.ts`, and add its type to `component-config.ts`
3. **Variable binding**: Components receive `variableValue` and `onVariableChange` props; the type compatibility check in `App.tsx` guards against mismatched variable types
4. **Responsive Design**: Components use `max-w-sm` by default; pass a custom `className` via the Designer's className field to override

## License

This project is provided as-is for building Sigma Computing plugins.
