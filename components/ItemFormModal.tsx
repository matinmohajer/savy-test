/**
 * Modal form component for creating and editing items
 * Refactored with APP_CONFIG and improved separation of concerns
 */

import { useEffect, useRef } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { itemFormSchema, type ItemFormValues } from '@/lib/validators';
import { Item } from '@/lib/types';
import { Modal, Input, Textarea, Button } from '@/components/ui';
import { CONTENT, UI_TEXT, MESSAGES } from '@/lib/constants';
import { APP_CONFIG } from '@/lib/config';

interface ItemFormModalProps {
  open: boolean;
  mode: 'create' | 'edit';
  initial?: Item;
  onClose: () => void;
  onSubmit: (data: ItemFormValues) => void;
  titleExists: (title: string, excludeId?: string) => boolean;
}

export function ItemFormModal({
  open,
  mode,
  initial,
  onClose,
  onSubmit,
  titleExists,
}: ItemFormModalProps) {
  const titleInputRef = useRef<HTMLInputElement>(null);
  
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setError,
  } = useForm<ItemFormValues>({
    resolver: zodResolver(itemFormSchema),
    defaultValues: initial
      ? { title: initial.title, subtitle: initial.subtitle }
      : { title: '', subtitle: '' },
  });

  // Reset form when modal opens/closes or initial values change
  useEffect(() => {
    if (open) {
      reset(
        initial
          ? { title: initial.title, subtitle: initial.subtitle }
          : { title: '', subtitle: '' }
      );
      // Focus title input after modal animation
      setTimeout(() => {
        titleInputRef.current?.focus();
      }, APP_CONFIG.UI.MODAL_FOCUS_DELAY);
    }
  }, [open, initial, reset]);

  const handleFormSubmit = handleSubmit((data) => {
    // Check for duplicate title if feature is enabled
    if (APP_CONFIG.FEATURES.DUPLICATE_CHECK) {
      const isDuplicate = titleExists(data.title, initial?.id);
      if (isDuplicate) {
        setError('title', {
          type: 'manual',
          message: MESSAGES.ERROR.DUPLICATE_TITLE,
        });
        return;
      }
    }

    onSubmit(data);
    reset();
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const modalTitle =
    mode === 'create' ? CONTENT.MODAL.CREATE_TITLE : CONTENT.MODAL.EDIT_TITLE;

  const submitButtonText = isSubmitting
    ? UI_TEXT.BUTTONS.SAVING
    : mode === 'create'
    ? UI_TEXT.BUTTONS.CREATE
    : UI_TEXT.BUTTONS.SAVE;

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={modalTitle}
      size={APP_CONFIG.UI.DEFAULT_MODAL_SIZE}
    >
      <form onSubmit={handleFormSubmit} className="space-y-4">
        {/* Title Input */}
        <Controller
          name="title"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              ref={(e) => {
                field.ref(e);
                titleInputRef.current = e;
              }}
              label={CONTENT.FORM.LABELS.TITLE}
              placeholder={CONTENT.FORM.PLACEHOLDERS.TITLE}
              error={errors.title?.message}
              autoComplete="off"
              required
            />
          )}
        />

        {/* Subtitle Textarea */}
        <Controller
          name="subtitle"
          control={control}
          render={({ field }) => (
            <Textarea
              {...field}
              label={CONTENT.FORM.LABELS.SUBTITLE}
              placeholder={CONTENT.FORM.PLACEHOLDERS.SUBTITLE}
              error={errors.subtitle?.message}
              rows={3}
            />
          )}
        />

        {/* Actions */}
        <div className="flex gap-3 justify-end pt-2">
          <Button
            type="button"
            variant="secondary"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            {UI_TEXT.BUTTONS.CANCEL}
          </Button>
          <Button type="submit" variant="primary" disabled={isSubmitting}>
            {submitButtonText}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
