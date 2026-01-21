import React, { useState } from 'react';
import { expenseService } from '../services/api';

const CATEGORY_ICONS = {
  'Alimentation': '🍔',
  'Transport': '🚗',
  'Logement': '🏠',
  'Loisirs': '🎮',
  'Santé': '💊',
  'Éducation': '📚',
  'Autre': '💰'
};

const ExpenseItem = ({ expense, onDeleted }) => {
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await expenseService.deleteExpense(expense.id);
      onDeleted();
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      alert('Erreur lors de la suppression de la dépense');
    } finally {
      setDeleting(false);
      setShowConfirm(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    }).format(date);
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XAF',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 flex-1">
          <div className="text-2xl">
            {CATEGORY_ICONS[expense.category] || '💰'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {expense.category}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {formatDate(expense.date)}
                </p>
              </div>
              <p className="text-lg font-semibold text-gray-900 dark:text-white ml-4">
                {formatAmount(expense.amount)}
              </p>
            </div>
            {expense.description && (
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300 truncate">
                {expense.description}
              </p>
            )}
          </div>
        </div>
        
        <div className="ml-4">
          {!showConfirm ? (
            <button
              onClick={() => setShowConfirm(true)}
              className="p-2 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
              aria-label="Supprimer"
            >
              🗑️
            </button>
          ) : (
            <div className="flex items-center space-x-2">
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-3 py-1 text-sm text-white bg-red-600 hover:bg-red-700 rounded disabled:opacity-50"
              >
                {deleting ? '...' : 'Confirmer'}
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                disabled={deleting}
                className="px-3 py-1 text-sm text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 rounded disabled:opacity-50"
              >
                Annuler
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExpenseItem;