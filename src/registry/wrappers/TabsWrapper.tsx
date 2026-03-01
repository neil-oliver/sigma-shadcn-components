import React, { useState } from 'react';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../../components/ui/tabs';
import { getDefaultsForType } from '../schema-registry';
import { cn } from '../../lib/utils';
import type { WrappedComponentProps } from '../wrapper-types';

interface TabItemData {
  value: string;
  label: string;
  content: string;
}

const TabsWrapper: React.FC<WrappedComponentProps> = ({ props, className, variableValue, onVariableChange }) => {
  const defaults = getDefaultsForType('tabs');
  const merged = { ...defaults, ...props };
  const tabs = (merged.tabs as TabItemData[]) || [];
  const defaultTab = (merged.defaultValue as string) || tabs[0]?.value || '';

  const [localValue, setLocalValue] = useState<string>(defaultTab);
  const activeTab = onVariableChange && variableValue != null ? String(variableValue) : localValue;

  const handleChange = (val: string) => {
    setLocalValue(val);
    onVariableChange?.(val);
  };

  return (
    <Tabs
      value={activeTab}
      onValueChange={handleChange}
      className={cn('w-full max-w-md', className)}
    >
      <TabsList>
        {tabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((tab) => (
        <TabsContent key={tab.value} value={tab.value}>
          <p className="text-sm text-muted-foreground">{tab.content}</p>
        </TabsContent>
      ))}
    </Tabs>
  );
};

export default TabsWrapper;
