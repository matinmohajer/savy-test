/**
 * Item card component displaying item details and action buttons
 * Refactored to use utility functions (DRY principle)
 */

import { Item } from '@/lib/types';
import { Button } from '@/components/ui';
import { CONTENT, UI_TEXT } from '@/lib/constants';
import { formatItemDate, interpolate } from '@/lib/utils';

interface ItemCardProps {
  item: Item;
  onEdit: (item: Item) => void;
  onDelete: (item: Item) => void;
}

export function ItemCard({ item, onEdit, onDelete }: ItemCardProps) {
  const formattedDate = formatItemDate(item.createdAt);
  
  const editAriaLabel = interpolate(CONTENT.ARIA_LABELS.EDIT_ITEM, {
    title: item.title,
  });
  
  const deleteAriaLabel = interpolate(CONTENT.ARIA_LABELS.DELETE_ITEM, {
    title: item.title,
  });

  return (
    <article className="bg-surface-elevated rounded-lg shadow-sm border border-border p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm text-text-muted mb-2">
            {CONTENT.ITEM_CARD.DATE_LABEL}: {formattedDate}
          </p>
          <h3 className="text-lg font-semibold text-text-primary mb-1 wrap-break-word">
            {item.title}
          </h3>
          {item.subtitle && (
            <p className="text-sm text-text-secondary wrap-break-word">
              {item.subtitle}
            </p>
          )}
        </div>
        <div className="flex gap-2 shrink-0">
          <Button
            onClick={() => onEdit(item)}
            variant="secondary"
            size="sm"
            aria-label={editAriaLabel}
          >
            {UI_TEXT.BUTTONS.EDIT}
          </Button>
          <Button
            onClick={() => onDelete(item)}
            variant="danger"
            size="sm"
            aria-label={deleteAriaLabel}
          >
            {UI_TEXT.BUTTONS.DELETE}
          </Button>
        </div>
      </div>
    </article>
  );
}
