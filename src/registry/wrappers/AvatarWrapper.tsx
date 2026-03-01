import React from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '../../components/ui/avatar';
import { getDefaultsForType } from '../schema-registry';
import { cn } from '../../lib/utils';
import type { WrappedComponentProps } from '../wrapper-types';

const AVATAR_SIZE_MAP: Record<string, string> = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-14 w-14',
};

const AvatarWrapper: React.FC<WrappedComponentProps> = ({ props, className }) => {
  const defaults = getDefaultsForType('avatar');
  const merged = { ...defaults, ...props };
  const sizeClass = AVATAR_SIZE_MAP[String(merged.size || 'md')] || AVATAR_SIZE_MAP.md;

  return (
    <Avatar className={cn(sizeClass, className)}>
      {String(merged.src || '') && (
        <AvatarImage src={String(merged.src)} alt="Avatar" />
      )}
      <AvatarFallback>{String(merged.fallback || 'CN')}</AvatarFallback>
    </Avatar>
  );
};

export default AvatarWrapper;
