import React, { Suspense, useEffect, useState, useCallback, useMemo, useRef } from 'react';
import {
  client,
  useConfig,
  useElementData,
  useVariable,
  useActionTrigger,
} from '@sigmacomputing/plugin';
import ComponentRenderer from './components/renderer/ComponentRenderer';
import ErrorBoundary from './components/ErrorBoundary';
import Onboarding from './Onboarding';
import {
  COMPONENT_TYPES,
  type ComponentType,
  type ComponentConfig,
  type SelectOption,
  type ControlType,
  DATA_BOUND_TYPES,
  INTERACTIVE_TYPES,
  ACTION_TYPES,
  VARIABLE_ALLOWED_TYPES,
  createDefaultConfig,
  isValidComponentConfig,
} from './types/component-config';
import type { SigmaConfig, SigmaData, WorkbookVariable } from './types/sigma';
import { getDefaultsForType } from './registry/schema-registry';
import './App.css';

const Designer = React.lazy(() => import('./components/designer/Designer'));

function buildEditorPanelConfig(componentType: ComponentType) {
  const panelConfig: Array<Record<string, unknown>> = [
    {
      name: 'componentType',
      type: 'dropdown',
      label: 'Component Type',
      values: [...COMPONENT_TYPES],
      defaultValue: 'button',
    },
  ];

  if (DATA_BOUND_TYPES.includes(componentType)) {
    panelConfig.push(
      { name: 'source', type: 'element', label: 'Data Source' },
      {
        name: 'dataColumn',
        type: 'column',
        source: 'source',
        allowMultiple: false,
        label: 'Data Column (for options)',
      },
    );
  }

  // Always present so useVariable('selectedValue') never encounters a missing
  // config entry regardless of render/effect timing.
  // allowedTypes restricts the Sigma variable picker to compatible types.
  const allowedVariableTypes = VARIABLE_ALLOWED_TYPES[componentType];
  const variableTypeHint = allowedVariableTypes
    ? `Variable (${allowedVariableTypes.join(' or ')})`
    : 'Variable';
  panelConfig.push({
    name: 'selectedValue',
    type: 'variable',
    label: variableTypeHint,
    ...(allowedVariableTypes ? { allowedTypes: allowedVariableTypes } : {}),
  });

  if (ACTION_TYPES.includes(componentType)) {
    panelConfig.push({
      name: 'onValueSelect',
      type: 'action-trigger',
      label: 'On Click Action',
    });
  }

  panelConfig.push(
    { name: 'config', type: 'text', label: 'Settings JSON', multiline: true, defaultValue: '{}' },
    { name: 'editMode', type: 'toggle', label: 'Edit Mode' },
  );

  return panelConfig;
}

// Register a default editor panel before React mounts (SDK expects early registration)
try {
  client.config.configureEditorPanel(buildEditorPanelConfig('button') as any);
} catch {
  // Client may not be ready in non-Sigma environments (e.g. local dev)
}

const App: React.FC = () => {
  const config: SigmaConfig = useConfig();
  const currentType = (
    config.componentType && COMPONENT_TYPES.includes(config.componentType as ComponentType)
      ? config.componentType
      : 'button'
  ) as ComponentType;

  const sigmaData: SigmaData = useElementData(config.source || '');
  const [variableRaw, setVariableRaw] = useVariable(config.selectedValue || '');
  const triggerOnValueSelect = useActionTrigger(config.onValueSelect || '');
  const variable = variableRaw as WorkbookVariable | null | undefined;
  const variableValue = variable?.defaultValue?.value;
  const variableType: ControlType | undefined = variable?.defaultValue?.type;
  const prevTypeRef = useRef<ComponentType>(currentType);

  const isInteractive = INTERACTIVE_TYPES.includes(currentType);
  const isVariableBound = isInteractive && Boolean(config.selectedValue);

  // Runtime type-mismatch check: detect when the bound variable's ControlType is
  // incompatible with what this component expects (e.g. boolean variable on radiogroup).
  const allowedForType = VARIABLE_ALLOWED_TYPES[currentType];
  const isVariableTypeMismatch =
    isVariableBound &&
    variableType != null &&
    allowedForType != null &&
    !allowedForType.includes(variableType);

  if (isVariableTypeMismatch) {
    console.warn(
      `[sigma-plugin] Variable type mismatch on "${currentType}": ` +
      `expected ${allowedForType!.map((t) => `"${t}"`).join(' or ')}, ` +
      `but bound variable is type "${variableType}". ` +
      `The variable binding has been suppressed — component will use its local state instead.`,
    );
  }

  const setVariable = useCallback(
    (...values: unknown[]) => {
      if (!isVariableBound || isVariableTypeMismatch) return;
      try {
        setVariableRaw(...values);
      } catch (err) {
        console.warn('Could not set variable:', err);
      }
    },
    [setVariableRaw, isVariableBound, isVariableTypeMismatch],
  );

  const [componentConfig, setComponentConfig] = useState<ComponentConfig>(() => {
    const def = createDefaultConfig(currentType);
    def.props = getDefaultsForType(currentType);
    return def;
  });

  useEffect(() => {
    client.config.configureEditorPanel(buildEditorPanelConfig(currentType) as any);

    if (prevTypeRef.current !== currentType) {
      prevTypeRef.current = currentType;

      const defaults = getDefaultsForType(currentType);
      const newConfig: ComponentConfig = {
        version: 1,
        type: currentType,
        props: defaults,
      };
      setComponentConfig(newConfig);
      client.config.set({ config: JSON.stringify(newConfig, null, 2) });
    }
  }, [currentType]);

  useEffect(() => {
    if (!config.config?.trim()) return;
    try {
      const parsed = JSON.parse(config.config);
      if (isValidComponentConfig(parsed) && parsed.type === currentType) {
        const defaults = getDefaultsForType(parsed.type);
        setComponentConfig({
          ...parsed,
          props: { ...defaults, ...parsed.props },
        });
      }
    } catch {
      // keep current state on parse failure
    }
  }, [config.config, currentType]);

  const handleSave = useCallback(
    (newConfig: ComponentConfig) => {
      const saved: ComponentConfig = { ...newConfig, type: currentType };
      setComponentConfig(saved);
      try {
        client.config.set({ config: JSON.stringify(saved, null, 2) });
      } catch (err) {
        console.error('Failed to persist config:', err);
      }
    },
    [currentType],
  );

  const dataOptions: SelectOption[] = useMemo(() => {
    if (!config.dataColumn || !sigmaData) return [];
    const col = sigmaData[config.dataColumn];
    if (!col) return [];

    const seen = new Set<string>();
    const opts: SelectOption[] = [];

    for (const raw of col) {
      if (raw == null) continue;
      const val = String(raw);
      if (seen.has(val)) continue;
      seen.add(val);
      opts.push({ label: val, value: val });
    }

    return opts;
  }, [sigmaData, config.dataColumn]);

  const isEditing = Boolean(config.editMode);

  // Show onboarding when no component type has been chosen and the plugin isn't in edit mode
  const showOnboarding = !isEditing && !config.componentType;

  // Build a human-readable warning for the renderer to display in author/explorer mode
  const variableWarning = isVariableTypeMismatch
    ? `Variable type mismatch: "${currentType}" expects ${allowedForType!.map((t) => `"${t}"`).join(' or ')} but the bound variable is type "${variableType}". Fix this in the editor panel by selecting a compatible variable.`
    : undefined;

  // Only pass variable binding when the type is correct
  const effectiveVariableValue = isVariableBound && !isVariableTypeMismatch ? variableValue : undefined;
  const effectiveOnVariableChange = isVariableBound && !isVariableTypeMismatch ? setVariable : undefined;

  return (
    <>
      {showOnboarding ? (
        <Onboarding
          hasComponentType={Boolean(config.componentType)}
          hasConfig={(() => {
            if (!config.config?.trim()) return false;
            try {
              const p = JSON.parse(config.config);
              return p && typeof p === 'object' && Object.keys(p.props ?? {}).length > 0;
            } catch { return false; }
          })()}
          hasVariable={Boolean(config.selectedValue)}
          editMode={isEditing}
        />
      ) : isEditing ? (
        <ErrorBoundary>
          <Suspense
            fallback={
              <div className="flex h-screen items-center justify-center text-sm text-muted-foreground">
                Loading designer…
              </div>
            }
          >
            <Designer
              type={currentType}
              config={componentConfig}
              onSave={handleSave}
              dataOptions={dataOptions}
            />
          </Suspense>
        </ErrorBoundary>
      ) : (
        <ComponentRenderer
          config={componentConfig}
          dataOptions={dataOptions}
          variableValue={effectiveVariableValue}
          onVariableChange={effectiveOnVariableChange}
          variableWarning={variableWarning}
          onAction={triggerOnValueSelect ?? undefined}
        />
      )}
    </>
  );
};

export default App;
