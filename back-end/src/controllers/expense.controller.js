import { validationResult } from 'express-validator';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import 'dotenv/config';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter });

const getExpenses = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const category = req.query.category;
    const search = req.query.search;

    const where = {
      userId: req.userId,
      ...(category && { category }),
      ...(search && {
        description: {
          contains: search,
          mode: 'insensitive'
        }
      })
    };

    const [expenses, total] = await Promise.all([
      prisma.expense.findMany({
        where,
        orderBy: { date: 'desc' },
        skip,
        take: limit
      }),
      prisma.expense.count({ where })
    ]);

    const totalPages = Math.ceil(total / limit);

    res.json({
      expenses,
      pagination: {
        currentPage: page,
        totalPages,
        totalItems: total,
        itemsPerPage: limit,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    });
  } catch (error) {
    next(error);
  }
};

const getExpenseById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const expense = await prisma.expense.findFirst({
      where: {
        id,
        userId: req.userId
      }
    });

    if (!expense) {
      return res.status(404).json({ error: 'Dépense non trouvée' });
    }

    res.json(expense);
  } catch (error) {
    next(error);
  }
};

const createExpense = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { amount, category, date, description } = req.body;

    const expense = await prisma.expense.create({
      data: {
        amount,
        category,
        date: new Date(date),
        description: description || null,
        userId: req.userId
      }
    });

    res.status(201).json({
      message: 'Dépense créée avec succès',
      expense
    });
  } catch (error) {
    next(error);
  }
};

const deleteExpense = async (req, res, next) => {
  try {
    const { id } = req.params;

    const expense = await prisma.expense.findFirst({
      where: {
        id,
        userId: req.userId
      }
    });

    if (!expense) {
      return res.status(404).json({ error: 'Dépense non trouvée' });
    }

    await prisma.expense.delete({
      where: { id }
    });

    res.json({ message: 'Dépense supprimée avec succès' });
  } catch (error) {
    next(error);
  }
};

const getTotalExpenses = async (req, res, next) => {
  try {
    const category = req.query.category;

    const where = {
      userId: req.userId,
      ...(category && { category })
    };

    const result = await prisma.expense.aggregate({
      where,
      _sum: {
        amount: true
      },
      _count: true
    });

    res.json({
      total: result._sum.amount || 0,
      count: result._count,
      category: category || 'all'
    });
  } catch (error) {
    next(error);
  }
};

export {
  getExpenses,
  getExpenseById,
  createExpense,
  deleteExpense,
  getTotalExpenses
};