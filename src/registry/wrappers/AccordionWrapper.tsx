import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../../components/ui/accordion';
import { getDefaultsForType } from '../schema-registry';
import { cn } from '../../lib/utils';
import type { WrappedComponentProps } from '../wrapper-types';

interface AccordionItemData {
  title: string;
  content: string;
}

const AccordionWrapper: React.FC<WrappedComponentProps> = ({ props, className }) => {
  const defaults = getDefaultsForType('accordion');
  const merged = { ...defaults, ...props };
  const items = (merged.items as AccordionItemData[]) || [];
  const isCollapsible = merged.collapsible !== false;

  const accordionItems = items.map((item, index) => (
    <AccordionItem key={index} value={`item-${index}`}>
      <AccordionTrigger>{item.title}</AccordionTrigger>
      <AccordionContent>{item.content}</AccordionContent>
    </AccordionItem>
  ));

  if (merged.type === 'multiple') {
    return (
      <Accordion type="multiple" className={cn('w-full max-w-md', className)}>
        {accordionItems}
      </Accordion>
    );
  }
  return (
    <Accordion
      type="single"
      collapsible={isCollapsible}
      className={cn('w-full max-w-md', className)}
    >
      {accordionItems}
    </Accordion>
  );
};

export default AccordionWrapper;
