import dotenv from 'dotenv';
import { Pool } from 'pg';
import fetch from 'node-fetch';

dotenv.config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

async function fetchExercises() {
  const res = await fetch('https://wger.de/api/v2/exerciseinfo/?limit=700&language=2');
  const data = await res.json();
  return data.results;
}

async function insertExercise(ex) {
  if (!ex.name || ex.name.trim() === '') return;

  const name = ex.name.trim();
  const description = ex.description || 'Sin descripción';
  const muscle_group = ex.category?.name || 'Desconocido';
  const equipment = ex.equipment?.map(e => e.name).join(', ') || 'Sin equipo';
  const difficulty = 'Media';
  const image_url = ex.images?.[0]?.image || null;

  try {
    await pool.query(
      `INSERT INTO exercises (name, description, muscle_group, equipment, difficulty, image_url)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (name) DO NOTHING`,
      [name, description, muscle_group, equipment, difficulty, image_url]
    );
    console.log(`✅ Insertado: ${name}`);
  } catch (err) {
    console.error(` Error al insertar ${name}:`, err.message);
  }
}

async function main() {
  const exercises = await fetchExercises();
  console.log(`📥 Obtenidos ${exercises.length} ejercicios...`);

  for (const ex of exercises) {
    await insertExercise(ex);
  }

  await pool.end();
  console.log(' Importación finalizada');
}

main();
