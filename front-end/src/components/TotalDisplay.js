import React from 'react';

const TotalDisplay = ({ total, category }) => {
  const formatAmount = (amount) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XAF',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg shadow-lg p-6 text-white">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium opacity-90">
          {category ? `Total ${category}` : 'Total des dépenses'}
        </h3>
        <span className="text-2xl">💰</span>
      </div>
      <p className="text-3xl font-bold">
        {formatAmount(total)}
      </p>
      {category && (
        <p className="text-xs opacity-75 mt-2">
          Catégorie filtrée
        </p>
      )}
    </div>
  );
};

export default TotalDisplay;