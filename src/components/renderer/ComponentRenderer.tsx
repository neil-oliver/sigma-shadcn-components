import React, { Suspense } from 'react';
import { client } from '@sigmacomputing/plugin';
import type { ComponentConfig, SelectOption } from '../../types/component-config';
import { renderComponent } from '../../registry/component-registry';
import ErrorBoundary from '../ErrorBoundary';

interface ComponentRendererProps {
  config: ComponentConfig;
  dataOptions?: SelectOption[];
  variableValue?: unknown;
  onVariableChange?: (...values: unknown[]) => void;
  /** Non-null when the bound variable's ControlType is incompatible with this component. */
  variableWarning?: string;
  /** Fires the workbook action-trigger wired to this plugin element. */
  onAction?: () => void | Promise<void>;
}

const ComponentRenderer: React.FC<ComponentRendererProps> = ({
  config,
  dataOptions,
  variableValue,
  onVariableChange,
  variableWarning,
  onAction,
}) => {
  const isAuthorOrExplorer = client.sigmaEnv === 'author' || client.sigmaEnv === 'explorer';
  const showWarning = Boolean(variableWarning) && isAuthorOrExplorer;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 p-4">
      {showWarning && (
        <div
          role="alert"
          className="flex w-full max-w-sm items-start gap-2 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-800"
        >
          <span className="mt-px shrink-0 text-amber-500">⚠</span>
          <span>{variableWarning}</span>
        </div>
      )}
      <ErrorBoundary>
        <Suspense fallback={null}>
          {renderComponent(
            config.type,
            config.props,
            config.style?.className,
            dataOptions,
            variableValue,
            onVariableChange,
            onAction,
          )}
        </Suspense>
      </ErrorBoundary>
    </div>
  );
};

export default ComponentRenderer;
