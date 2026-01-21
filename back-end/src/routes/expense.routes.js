import express from 'express';
import { body, query } from 'express-validator';
import * as expenseController from '../controllers/expense.controller.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

const VALID_CATEGORIES = [
  'Alimentation',
  'Transport',
  'Logement',
  'Loisirs',
  'Santé',
  'Éducation',
  'Autre',
  ''
];

router.use(authMiddleware);

router.get(
  '/',
  [
    query('page').optional().isInt({ min: 1 }).withMessage('La page doit être un entier positif'),
    query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('La limite doit être entre 1 et 100'),
    query('category').optional().isIn(VALID_CATEGORIES).withMessage('Catégorie invalide'),
    query('search').optional().isString().withMessage('La recherche doit être une chaîne de caractères')
  ],
  expenseController.getExpenses
);

router.get('/:id', expenseController.getExpenseById);

router.post(
  '/',
  [
    body('amount')
      .isFloat({ min: 0.01 })
      .withMessage('Le montant doit être un nombre positif'),
    body('category')
      .isIn(VALID_CATEGORIES)
      .withMessage('Catégorie invalide'),
    body('date')
      .isISO8601()
      .withMessage('Date invalide'),
    body('description')
      .optional()
      .isString()
      .isLength({ max: 255 })
      .withMessage('La description ne peut pas dépasser 255 caractères')
  ],
  expenseController.createExpense
);

router.delete('/:id', expenseController.deleteExpense);

router.get('/stats/total', expenseController.getTotalExpenses);

export default router;