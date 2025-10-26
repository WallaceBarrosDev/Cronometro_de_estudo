import db from '../config/db';

let connection: any;

const getConnection = async () => {
  if (!connection) {
    connection = await db.createConnection();
  }
  return connection;
};

export const start = async (userId: number) => {
  const conn = await getConnection();
  const result = await conn.query('INSERT INTO sessions (user_id, start_time) VALUES (?, ?)', [userId, new Date()]);
  return result[0].insertId;
};

export const pause = async (sessionId: number) => {
  const conn = await getConnection();
  await conn.query('UPDATE sessions SET status = ? WHERE id = ?', ['paused', sessionId]);
};

export const resume = async (sessionId: number) => {
  const conn = await getConnection();
  await conn.query('UPDATE sessions SET status = ? WHERE id = ?', ['active', sessionId]);
};

export const stop = async (sessionId: number) => {
  const conn = await getConnection();
  const [rows] = await conn.query('SELECT start_time FROM sessions WHERE id = ?', [sessionId]);
  const startTime = new Date(rows[0].start_time);
  const endTime = new Date();
  const duration = Math.floor((endTime.getTime() - startTime.getTime()) / 1000);
  await conn.query('UPDATE sessions SET end_time = ?, duration = ?, status = ? WHERE id = ?', [endTime, duration, 'stopped', sessionId]);
};

export const cancel = async (sessionId: number) => {
    const conn = await getConnection();
    await conn.query('UPDATE sessions SET status = ? WHERE id = ?', ['canceled', sessionId]);
  };
