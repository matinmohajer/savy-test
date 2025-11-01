/**
 * Header component with title and Create Item button
 * Now uses global Button component and centralized constants
 */

import { Button } from '@/components/ui';
import { CONTENT, UI_TEXT } from '@/lib/constants';

interface HeaderProps {
  onCreateClick: () => void;
}

export function Header({ onCreateClick }: HeaderProps) {
  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-text-primary">
            {CONTENT.HEADER.TITLE}
          </h1>
          <Button
            onClick={onCreateClick}
            variant="primary"
            aria-label={CONTENT.ARIA_LABELS.CREATE_ITEM}
          >
            {UI_TEXT.ACTIONS.CREATE_ITEM}
          </Button>
        </div>
      </div>
    </header>
  );
}
