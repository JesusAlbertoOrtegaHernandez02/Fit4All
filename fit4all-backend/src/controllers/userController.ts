import { Request, Response } from 'express';
import { pool } from '../db';
import fs from 'fs';
import path from 'path';

// ✅ Obtener perfil del usuario
export const getProfile = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;
  console.log('[DEBUG] userId desde token:', userId);

  try {
    const result = await pool.query(
      'SELECT id, username, email, first_name, last_name, height_cm, weight_kg, avatar_url FROM users WHERE id = $1',
      [userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    const user = result.rows[0];

    // ✅ Convertir a camelCase antes de enviarlo al frontend
    res.json({
      id: user.id,
      username: user.username,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
      heightCm: user.height_cm,
      weightKg: user.weight_kg,
      avatarUrl: user.avatar_url
    });

  } catch (error) {
    console.error('[ERROR getProfile]:', error);
    res.status(500).json({ message: 'Error al obtener el perfil' });
  }
};

// ✅ Actualizar perfil del usuario
export const updateProfile = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;
  const { firstName, lastName, email, heightCm, weightKg } = req.body;

  try {
    await pool.query(
      `UPDATE users SET
                      first_name = $1,
                      last_name = $2,
                      email = $3,
                      height_cm = $4,
                      weight_kg = $5
       WHERE id = $6`,
      [firstName, lastName, email, heightCm, weightKg, userId]
    );

    res.json({ message: 'Perfil actualizado correctamente' });

  } catch (error) {
    console.error('[ERROR updateProfile]:', error);
    res.status(500).json({ message: 'Error al actualizar perfil' });
  }
};


export const uploadAvatar = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;

  if (!req.file) {
    return res.status(400).json({ message: 'No se proporcionó imagen' });
  }

  // ✅ URL completa accesible para todos los clientes
  const baseUrl = process.env.BASE_URL || 'http://localhost:3000';
  const avatarUrl = `${baseUrl}/uploads/${req.file.filename}`;

  try {
    await pool.query('UPDATE users SET avatar_url = $1 WHERE id = $2', [avatarUrl, userId]);
    res.json({ message: 'Avatar actualizado', avatarUrl });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al subir avatar' });
  }
};


// ✅ Obtener estadísticas de rutinas, dietas y progreso
export const getUserStats = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;

  try {
    const [routines, diets, progress] = await Promise.all([
      pool.query('SELECT COUNT(*) FROM routines WHERE user_id = $1', [userId]),
      pool.query('SELECT COUNT(*) FROM diets WHERE user_id = $1', [userId]),
      pool.query('SELECT COUNT(*) FROM progress WHERE user_id = $1', [userId])
    ]);

    res.json({
      routines: parseInt(routines.rows[0].count),
      diets: parseInt(diets.rows[0].count),
      progress: parseInt(progress.rows[0].count)
    });

  } catch (error) {
    console.error('[ERROR getUserStats]:', error);
    res.status(500).json({ message: 'Error al obtener estadísticas' });
  }
};
