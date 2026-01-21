import React from 'react';
import ExpenseItem from './ExpenseItem';

const ExpenseList = ({ expenses, onExpenseDeleted }) => {
  if (!expenses || expenses.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-8 text-center">
        <p className="text-gray-500 dark:text-gray-400">
          Aucune dépense trouvée. Commencez par en ajouter une !
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {expenses.map(expense => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            onDeleted={onExpenseDeleted}
          />
        ))}
      </div>
    </div>
  );
};

export default ExpenseList;