import React from 'react';
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../../components/ui/breadcrumb';
import { Slash } from 'lucide-react';
import { getDefaultsForType } from '../schema-registry';
import type { WrappedComponentProps } from '../wrapper-types';

interface BreadcrumbItemData {
  label: string;
  href?: string;
}

const BreadcrumbWrapper: React.FC<WrappedComponentProps> = ({ props, className }) => {
  const defaults = getDefaultsForType('breadcrumb');
  const merged = { ...defaults, ...props };
  const items = (merged.items as BreadcrumbItemData[]) || [];
  const useSlash = merged.separator === 'slash';

  return (
    <Breadcrumb className={className}>
      <BreadcrumbList>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <React.Fragment key={index}>
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage>{item.label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href={item.href || '#'}>
                    {item.label}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {!isLast && (
                <BreadcrumbSeparator>
                  {useSlash ? <Slash className="h-4 w-4" /> : undefined}
                </BreadcrumbSeparator>
              )}
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
};

export default BreadcrumbWrapper;
