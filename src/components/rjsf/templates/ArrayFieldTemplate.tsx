import React from 'react';
import type { ArrayFieldTemplateProps } from '@rjsf/utils';
import { Button } from '../../ui/button';
import { Separator } from '../../ui/separator';
import { Plus } from 'lucide-react';

const ArrayFieldTemplate: React.FC<ArrayFieldTemplateProps> = ({
  items,
  canAdd,
  onAddClick,
  title,
}) => {
  return (
    <div className="space-y-3">
      {title && <h4 className="text-sm font-medium">{title}</h4>}

      {items.map((element, index) => (
        <div key={index}>
          {index > 0 && <Separator className="my-2" />}
          {element}
        </div>
      ))}

      {canAdd && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="gap-1"
          onClick={onAddClick}
        >
          <Plus className="h-3 w-3" />
          Add
        </Button>
      )}
    </div>
  );
};

export default ArrayFieldTemplate;
