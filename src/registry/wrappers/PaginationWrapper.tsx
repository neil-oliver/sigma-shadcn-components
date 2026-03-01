import React, { useState } from 'react';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '../../components/ui/pagination';
import { getDefaultsForType } from '../schema-registry';
import type { WrappedComponentProps } from '../wrapper-types';

const PaginationWrapper: React.FC<WrappedComponentProps> = ({ props, className, variableValue, onVariableChange }) => {
  const defaults = getDefaultsForType('pagination');
  const merged = { ...defaults, ...props };
  const totalPages = Math.max(1, Number(merged.totalPages) || 10);
  const fallback = Math.max(1, Math.min(totalPages, Number(merged.currentPage) || 1));
  const [localPage, setLocalPage] = useState(fallback);
  const currentPage = onVariableChange && variableValue != null
    ? Math.max(1, Math.min(totalPages, Number(variableValue)))
    : localPage;
  const showPrevNext = merged.showPrevNext !== false;

  const handlePageChange = (page: number) => {
    const clamped = Math.max(1, Math.min(totalPages, page));
    setLocalPage(clamped);
    onVariableChange?.(clamped);
  };

  const pages: (number | 'ellipsis')[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (currentPage > 3) pages.push('ellipsis');
    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    if (currentPage < totalPages - 2) pages.push('ellipsis');
    pages.push(totalPages);
  }

  return (
    <Pagination className={className}>
      <PaginationContent>
        {showPrevNext && (
          <PaginationItem>
            <PaginationPrevious
              href="#"
              onClick={(e) => { e.preventDefault(); handlePageChange(currentPage - 1); }}
              aria-disabled={currentPage <= 1}
              tabIndex={currentPage <= 1 ? -1 : undefined}
              className={currentPage <= 1 ? 'pointer-events-none opacity-50' : ''}
            />
          </PaginationItem>
        )}
        {pages.map((page, idx) =>
          page === 'ellipsis' ? (
            <PaginationItem key={`ellipsis-${idx}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={page}>
              <PaginationLink
                href="#"
                isActive={page === currentPage}
                onClick={(e) => { e.preventDefault(); handlePageChange(page); }}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          ),
        )}
        {showPrevNext && (
          <PaginationItem>
            <PaginationNext
              href="#"
              onClick={(e) => { e.preventDefault(); handlePageChange(currentPage + 1); }}
              aria-disabled={currentPage >= totalPages}
              tabIndex={currentPage >= totalPages ? -1 : undefined}
              className={currentPage >= totalPages ? 'pointer-events-none opacity-50' : ''}
            />
          </PaginationItem>
        )}
      </PaginationContent>
    </Pagination>
  );
};

export default PaginationWrapper;
