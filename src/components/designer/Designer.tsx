import React, { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import Form from '@rjsf/core';
import validator from '@rjsf/validator-ajv8';
import type { IChangeEvent } from '@rjsf/core';

import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Save, RotateCcw, HelpCircle, Database, Variable, Zap, MousePointer2, Info } from 'lucide-react';

import type { TemplatesType } from '@rjsf/utils';
import ComponentPreview from './ComponentPreview';
import { shadcnTemplates, shadcnWidgets } from '../rjsf/theme';
import { getSchemaForType } from '../../registry/schema-registry';
import {
  type ComponentType,
  type ComponentConfig,
  type SelectOption,
  DATA_BOUND_TYPES,
  INTERACTIVE_TYPES,
  ACTION_TYPES,
} from '../../types/component-config';

interface DesignerProps {
  type: ComponentType;
  config: ComponentConfig;
  onSave: (config: ComponentConfig) => void;
  dataOptions?: SelectOption[];
}

const Designer: React.FC<DesignerProps> = ({ type, config, onSave, dataOptions }) => {
  const [formData, setFormData] = useState<Record<string, unknown>>(config.props);
  const [customClassName, setCustomClassName] = useState(config.style?.className || '');
  const [savedAt, setSavedAt] = useState<number | null>(null);

  const configRef = useRef(config);
  useEffect(() => {
    if (configRef.current === config) return;
    configRef.current = config;
    setFormData(config.props);
    setCustomClassName(config.style?.className || '');
  }, [config]);

  const hasUnsavedChanges =
    JSON.stringify(formData) !== JSON.stringify(config.props) ||
    customClassName !== (config.style?.className || '');

  const schemaEntry = useMemo(() => getSchemaForType(type), [type]);

  const handleFormChange = useCallback((e: IChangeEvent) => {
    if (e.formData) {
      setFormData(e.formData);
    }
  }, []);

  const handleSave = useCallback(() => {
    const newConfig: ComponentConfig = {
      version: 1,
      type,
      props: formData,
      style: customClassName ? { className: customClassName } : undefined,
    };
    onSave(newConfig);
    setSavedAt(Date.now());
  }, [type, formData, customClassName, onSave]);

  const handleReset = useCallback(() => {
    setFormData(config.props);
    setCustomClassName(config.style?.className || '');
  }, [config]);

  const isDataBound = DATA_BOUND_TYPES.includes(type);
  const isInteractive = INTERACTIVE_TYPES.includes(type);
  const hasAction = ACTION_TYPES.includes(type);

  return (
    <div className="flex h-screen flex-col bg-background text-foreground">
      {/* Toolbar */}
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <h2 className="text-sm font-semibold">
            Component Designer — <span className="capitalize">{type}</span>
          </h2>
          {hasUnsavedChanges && (
            <span className="flex items-center gap-1 text-xs text-amber-500 font-medium">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-500" />
              Unsaved changes
            </span>
          )}
          {!hasUnsavedChanges && savedAt !== null && (
            <span className="text-xs text-muted-foreground">Saved</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {/* Help popover */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground">
                <HelpCircle className="h-4 w-4" />
                <span className="sr-only">Help</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-80 text-sm space-y-4 p-4">
              <div>
                <p className="font-semibold mb-1">How the Designer works</p>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  Edit props in the left pane and watch the live preview update on the right.
                  Hit <span className="font-medium text-foreground">Save</span> to commit changes
                  to the Sigma workbook. <span className="font-medium text-foreground">Reset</span> discards
                  any edits since the last save.
                </p>
              </div>
              <Separator />
              <div className="space-y-3">
                <p className="font-semibold">Sigma Editor Panel</p>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  These bindings live in the Sigma properties sidebar, not here:
                </p>
                <div className="space-y-2.5">
                  <div className="flex items-start gap-2.5">
                    <Database className="h-3.5 w-3.5 mt-0.5 shrink-0 text-primary" />
                    <div className="text-xs">
                      <span className="font-medium text-foreground">Data Source + Data Column</span>
                      <span className="text-muted-foreground"> — populates dynamic options for Select, Radio Group, and Toggle Group.</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Variable className="h-3.5 w-3.5 mt-0.5 shrink-0 text-primary" />
                    <div className="text-xs">
                      <span className="font-medium text-foreground">Variable</span>
                      <span className="text-muted-foreground"> — links the component value to a Sigma variable so it drives filters or parameters.</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Zap className="h-3.5 w-3.5 mt-0.5 shrink-0 text-primary" />
                    <div className="text-xs">
                      <span className="font-medium text-foreground">On Click Action</span>
                      <span className="text-muted-foreground"> — fires a Sigma action when a Button is clicked.</span>
                    </div>
                  </div>
                </div>
              </div>
              <Separator />
              <div className="flex items-start gap-2.5">
                <MousePointer2 className="h-3.5 w-3.5 mt-0.5 shrink-0 text-muted-foreground" />
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Disable <span className="font-medium text-foreground">Edit Mode</span> in the Sigma
                  properties panel when you're done to switch back to the live component view.
                </p>
              </div>
            </PopoverContent>
          </Popover>

          <Button variant="outline" size="sm" onClick={handleReset} className="gap-1.5">
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </Button>
          <Button size="sm" onClick={handleSave} className="gap-1.5" disabled={!hasUnsavedChanges}>
            <Save className="h-3.5 w-3.5" />
            Save
          </Button>
        </div>
      </div>

      {/* Main content: form + preview split */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left pane: config form */}
        <div className="w-1/2 overflow-y-auto border-r border-border p-4">
          <div className="space-y-5">
            {/* Sigma editor panel callout */}
            {(isDataBound || isInteractive || hasAction) && (
              <div className="flex items-start gap-2.5 rounded-md border border-border bg-muted/30 px-3 py-2.5 text-xs text-muted-foreground">
                <Info className="h-3.5 w-3.5 mt-0.5 shrink-0 text-primary" />
                <span>
                  {isDataBound && (
                    <>
                      Connect a <span className="font-medium text-foreground">Data Source</span> and{' '}
                      <span className="font-medium text-foreground">Data Column</span> for dynamic options.{' '}
                    </>
                  )}
                  {isInteractive && (
                    <>
                      Bind a <span className="font-medium text-foreground">Variable</span> to sync this
                      component with Sigma filters.{' '}
                    </>
                  )}
                  {hasAction && (
                    <>
                      Set an <span className="font-medium text-foreground">On Click Action</span> to fire
                      Sigma events on click.{' '}
                    </>
                  )}
                  These are configured in the <span className="font-medium text-foreground">Sigma properties panel</span>.
                </span>
              </div>
            )}

            {/* RJSF-driven prop form */}
            <div>
              <h3 className="mb-3 text-sm font-medium">Props</h3>
              <Form
                key={type}
                schema={schemaEntry.jsonSchema}
                uiSchema={{
                  ...schemaEntry.uiSchema,
                  'ui:submitButtonOptions': { norender: true },
                }}
                formData={formData}
                validator={validator}
                onChange={handleFormChange}
                templates={shadcnTemplates as Partial<TemplatesType>}
                widgets={shadcnWidgets}
                liveValidate
              />
            </div>

            <Separator />

            {/* Custom className */}
            <div className="space-y-2">
              <Label htmlFor="customClassName">Custom className</Label>
              <Input
                id="customClassName"
                value={customClassName}
                onChange={(e) => setCustomClassName(e.target.value)}
                placeholder="e.g. w-full rounded-xl"
              />
              <p className="text-xs text-muted-foreground">
                Tailwind classes applied to the component wrapper
              </p>
            </div>
          </div>
        </div>

        {/* Right pane: live preview */}
        <div className="w-1/2 overflow-y-auto p-4">
          <ComponentPreview
            type={type}
            props={formData}
            className={customClassName || undefined}
            dataOptions={isDataBound ? dataOptions : undefined}
          />
        </div>
      </div>
    </div>
  );
};

export default Designer;
