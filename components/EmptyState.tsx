/**
 * Empty state component shown when no items exist
 * Now uses global Button component and centralized constants
 */

import { Button } from '@/components/ui';
import { CONTENT, UI_TEXT } from '@/lib/constants';

interface EmptyStateProps {
  onCreateClick: () => void;
}

export function EmptyState({ onCreateClick }: EmptyStateProps) {
  return (
    <div className="text-center py-12">
      <svg
        className="mx-auto h-12 w-12 text-neutral-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
        />
      </svg>
      <h3 className="mt-2 text-sm font-semibold text-text-primary">
        {CONTENT.EMPTY_STATE.TITLE}
      </h3>
      <p className="mt-1 text-sm text-text-muted">
        {CONTENT.EMPTY_STATE.DESCRIPTION}
      </p>
      <div className="mt-6">
        <Button onClick={onCreateClick} variant="primary">
          <svg
            className="-ml-0.5 mr-1.5 h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
          </svg>
          {UI_TEXT.ACTIONS.CREATE_ITEM}
        </Button>
      </div>
    </div>
  );
}
