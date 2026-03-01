import React from 'react';
import type { FieldTemplateProps } from '@rjsf/utils';
import { Label } from '../../ui/label';

const FieldTemplate: React.FC<FieldTemplateProps> = ({
  id,
  label,
  required,
  description,
  errors,
  children,
  schema,
  hidden,
}) => {
  if (hidden) return <div className="hidden">{children}</div>;

  const isBoolean = schema.type === 'boolean';

  if (isBoolean) {
    return (
      <div className="space-y-1">
        {children}
        {errors}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {label && (
        <Label htmlFor={id}>
          {label}
          {required && <span className="text-destructive ml-1">*</span>}
        </Label>
      )}
      {children}
      {description && description}
      {errors}
    </div>
  );
};

export default FieldTemplate;
