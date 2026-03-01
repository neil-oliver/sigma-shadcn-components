import React from 'react';
import type { ObjectFieldTemplateProps } from '@rjsf/utils';

const ObjectFieldTemplate: React.FC<ObjectFieldTemplateProps> = ({
  properties,
  title,
  description,
}) => {
  return (
    <div className="space-y-4">
      {title && <h4 className="text-sm font-medium">{title}</h4>}
      {description && description}
      {properties.map((prop) => (
        <div key={prop.name}>{prop.content}</div>
      ))}
    </div>
  );
};

export default ObjectFieldTemplate;
