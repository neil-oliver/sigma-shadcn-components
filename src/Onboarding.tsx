import React from 'react';
import { Badge } from './components/ui/badge';
import { Layers, SlidersHorizontal, Variable, Zap, Database, Paintbrush } from 'lucide-react';

interface StepCardProps {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
  complete?: boolean;
}

function StepCard({ icon: Icon, title, children, complete = false }: StepCardProps) {
  return (
    <div className="rounded-lg border border-border bg-card text-card-foreground p-5 shadow-sm">
      <div className="flex items-start gap-3">
        <div
          className={`h-9 w-9 rounded-md flex items-center justify-center border ${
            complete
              ? 'bg-primary text-primary-foreground border-primary'
              : 'bg-muted text-muted-foreground border-border'
          }`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-medium leading-none">{title}</h4>
            {complete && (
              <Badge variant="secondary" className="text-[10px]">
                Configured
              </Badge>
            )}
          </div>
          <div className="text-sm text-muted-foreground">{children}</div>
        </div>
      </div>
    </div>
  );
}

interface OnboardingProps {
  hasComponentType: boolean;
  hasConfig: boolean;
  hasVariable: boolean;
  editMode: boolean;
}

function Onboarding({
  hasComponentType,
  hasConfig,
  hasVariable,
  editMode,
}: OnboardingProps) {
  return (
    <div className="h-screen bg-background text-foreground flex items-center justify-center p-6">
      <div className="w-full max-w-4xl">
        <div className="rounded-xl border border-border bg-card text-card-foreground p-8 shadow-sm">
          <div className="flex items-start justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Layers className="h-6 w-6 text-primary" />
                <h2 className="text-xl font-semibold tracking-tight">Sigma UI Components</h2>
                <Badge variant="secondary">Getting Started</Badge>
              </div>
              <p className="text-sm text-muted-foreground max-w-2xl">
                Add beautiful shadcn/ui components to your Sigma workbooks. Choose a component type,
                configure its appearance and behavior, then optionally bind it to a Sigma variable
                for interactive filtering and input.
              </p>
            </div>
          </div>

          {!editMode && (
            <div className="mt-4 rounded-md border border-border bg-muted/30 text-muted-foreground px-4 py-3 text-sm">
              Enable <span className="font-medium">Edit Mode</span> in the Sigma properties panel
              to configure the plugin.
            </div>
          )}

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <StepCard icon={SlidersHorizontal} title="Choose a Component" complete={hasComponentType}>
              Select a component type from the{' '}
              <span className="font-medium">Component Type</span> dropdown in the editor panel.
              Options include buttons, inputs, selects, sliders, and more.
            </StepCard>
            <StepCard icon={Paintbrush} title="Configure Settings" complete={hasConfig}>
              Use the <span className="font-medium">Settings JSON</span> field or the visual
              designer in Edit Mode to control labels, variants, sizes, and other component props.
            </StepCard>
            <StepCard icon={Variable} title="Bind to a Variable" complete={hasVariable}>
              Optionally link the component to a{' '}
              <span className="font-medium">Sigma Variable</span> so its value drives filters or
              parameters across your workbook.
            </StepCard>
          </div>

          <div className="mt-6 rounded-lg border border-border bg-muted/20 p-5">
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <Layers className="h-4 w-4" />
              Available Components
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm text-muted-foreground">
              {[
                ['Button', 'Trigger actions'],
                ['Input / Textarea', 'Text entry'],
                ['Select', 'Dropdown picker'],
                ['Checkbox / Switch', 'Boolean toggles'],
                ['Radio Group', 'Single selection'],
                ['Slider', 'Numeric range'],
                ['Toggle / Toggle Group', 'Option switching'],
                ['Badge / Alert', 'Status indicators'],
                ['Progress', 'Numeric display'],
                ['Avatar', 'User imagery'],
                ['Calendar', 'Date picker'],
                ['Pagination', 'Page control'],
                ['Breadcrumb', 'Navigation trail'],
                ['Accordion', 'Collapsible content'],
              ].map(([name, desc]) => (
                <div key={name} className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <div>
                    <span className="font-medium text-foreground">{name}</span>
                    {' – '}
                    {desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-lg border border-border bg-muted/20 p-5">
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <Database className="h-4 w-4" />
              Data-Driven Options
            </h3>
            <p className="text-sm text-muted-foreground">
              Components like <span className="font-medium text-foreground">Select</span>,{' '}
              <span className="font-medium text-foreground">Radio Group</span>, and{' '}
              <span className="font-medium text-foreground">Toggle Group</span> can pull their
              options dynamically from a Sigma element. Connect a{' '}
              <span className="font-medium text-foreground">Data Source</span> and choose a{' '}
              <span className="font-medium text-foreground">Data Column</span> in the editor panel
              to populate choices automatically.
            </p>
          </div>

          <div className="mt-6 rounded-lg border border-border bg-muted/20 p-5">
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <Zap className="h-4 w-4" />
              Actions
            </h3>
            <p className="text-sm text-muted-foreground">
              The <span className="font-medium text-foreground">Button</span> component supports an{' '}
              <span className="font-medium text-foreground">On Click Action</span> trigger. Wire it
              to any Sigma action in the editor panel to send events, open modals, or refresh data
              when clicked.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Onboarding;
