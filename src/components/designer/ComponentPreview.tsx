import React, { Suspense } from 'react';
import type { ComponentType, SelectOption } from '../../types/component-config';
import { renderComponent } from '../../registry/component-registry';
import ErrorBoundary from '../ErrorBoundary';

interface ComponentPreviewProps {
  type: ComponentType;
  props: Record<string, unknown>;
  className?: string;
  dataOptions?: SelectOption[];
}

const ComponentPreview: React.FC<ComponentPreviewProps> = ({
  type,
  props,
  className,
  dataOptions,
}) => {
  return (
    <div className="flex h-full flex-col">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-medium text-muted-foreground">Live Preview</h3>
        <span className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">
          {type}
        </span>
      </div>
      <div className="flex flex-1 items-center justify-center rounded-lg border-2 border-dashed border-border bg-background p-8">
        <ErrorBoundary>
          <Suspense fallback={null}>
            {renderComponent(type, props, className, dataOptions)}
          </Suspense>
        </ErrorBoundary>
      </div>
    </div>
  );
};

export default ComponentPreview;
