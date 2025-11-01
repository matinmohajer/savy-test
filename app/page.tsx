/**
 * List Manager - Main page component
 * Refactored with service layer and improved separation of concerns
 */

'use client';

import { useState, useMemo } from 'react';
import { Header } from '@/components/Header';
import { EmptyState } from '@/components/EmptyState';
import { ItemCard } from '@/components/ItemCard';
import { ItemFormModal } from '@/components/ItemFormModal';
import { Alert } from '@/components/ui';
import { useItemsStore } from '@/lib/useItemsStore';
import { Item } from '@/lib/types';
import { ItemFormValues } from '@/lib/validators';
import { MESSAGES, UI_TEXT } from '@/lib/constants';
import { APP_CONFIG } from '@/lib/config';
import { createItem, updateItem, sortItemsByDate } from '@/lib/services/itemService';

type ModalState = {
  open: boolean;
  mode: 'create' | 'edit';
  item?: Item;
};

export default function Home() {
  const { items, loaded, addItem, updateItem: updateStoreItem, deleteItem, titleExists } = useItemsStore();
  const [modalState, setModalState] = useState<ModalState>({
    open: false,
    mode: 'create',
  });
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Sort items using service layer
  const sortedItems = useMemo(() => sortItemsByDate(items), [items]);

  const handleOpenCreateModal = () => {
    setModalState({ open: true, mode: 'create' });
  };

  const handleOpenEditModal = (item: Item) => {
    setModalState({ open: true, mode: 'edit', item });
  };

  const handleCloseModal = () => {
    setModalState({ open: false, mode: 'create', item: undefined });
  };

  const handleFormSubmit = (formData: ItemFormValues) => {
    if (modalState.mode === 'create') {
      // Use service layer to create item
      const newItem = createItem(formData);
      addItem(newItem);
      showSuccessMessage(MESSAGES.SUCCESS.ITEM_CREATED);
    } else if (modalState.mode === 'edit' && modalState.item) {
      // Use service layer to update item
      const updatedItem = updateItem(modalState.item, formData);
      updateStoreItem(updatedItem);
      showSuccessMessage(MESSAGES.SUCCESS.ITEM_UPDATED);
    }
    handleCloseModal();
  };

  const handleDelete = (item: Item) => {
    // Use config for feature flag
    const message = APP_CONFIG.FEATURES.CONFIRM_DELETE
      ? MESSAGES.CONFIRMATION.DELETE_ITEM
      : null;
    
    const confirmed = message ? window.confirm(message) : true;
    
    if (confirmed) {
      deleteItem(item.id);
      showSuccessMessage(MESSAGES.SUCCESS.ITEM_DELETED);
    }
  };

  const showSuccessMessage = (message: string) => {
    setSuccessMessage(message);
    setTimeout(() => {
      setSuccessMessage(null);
    }, APP_CONFIG.UI.SUCCESS_MESSAGE_DURATION);
  };

  // Show loading state on initial load
  if (!loaded) {
    return (
      <div className="min-h-screen bg-background">
        <Header onCreateClick={handleOpenCreateModal} />
        <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="text-center text-text-muted">
            {UI_TEXT.LOADING.DEFAULT}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onCreateClick={handleOpenCreateModal} />

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Success message */}
        {successMessage && (
          <div className="mb-6">
            <Alert variant="success" onClose={() => setSuccessMessage(null)}>
              {successMessage}
            </Alert>
          </div>
        )}

        {/* Items list or empty state */}
        {sortedItems.length === 0 ? (
          <EmptyState onCreateClick={handleOpenCreateModal} />
        ) : (
          <div className="space-y-4">
            {sortedItems.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onEdit={handleOpenEditModal}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modal for create/edit */}
      <ItemFormModal
        open={modalState.open}
        mode={modalState.mode}
        initial={modalState.item}
        onClose={handleCloseModal}
        onSubmit={handleFormSubmit}
        titleExists={titleExists}
      />
    </div>
  );
}
