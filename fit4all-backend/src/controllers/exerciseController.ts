// src/controllers/exerciseController.ts
import { Request, Response } from 'express';
import { pool } from '../db';

export const getExercises = async (req: Request, res: Response) => {
  const { muscle, equipment, difficulty } = req.query;

  let baseQuery = 'SELECT * FROM exercises';
  const filters: string[] = [];
  const values: any[] = [];

  if (muscle) {
    values.push(`%${muscle}%`);
    filters.push(`LOWER(muscle_group) LIKE LOWER($${values.length})`);
  }

  if (equipment) {
    values.push(`%${equipment}%`);
    filters.push(`LOWER(equipment) LIKE LOWER($${values.length})`);
  }

  if (difficulty) {
    values.push(difficulty);
    filters.push(`difficulty = $${values.length}`);
  }

  if (filters.length > 0) {
    baseQuery += ' WHERE ' + filters.join(' AND ');
  }

  try {
    const result = await pool.query(baseQuery, values);
    res.json(result.rows);
  } catch (error) {
    console.error('Error al obtener ejercicios:', error);
    res.status(500).json({ message: 'Error al obtener ejercicios' });
  }
};
