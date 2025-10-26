import db from '../config/db';

let connection: any;

const getConnection = async () => {
  if (!connection) {
    connection = await db.createConnection();
  }
  return connection;
};

export const getStats = async (userId: number) => {
  const conn = await getConnection();
  const [sessions] = await conn.query('SELECT duration, end_time FROM sessions WHERE user_id = ? AND status = ?', [userId, 'stopped']);

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfYear = new Date(now.getFullYear(), 0, 1);

  let total_day = 0;
  let total_week = 0;
  let total_month = 0;
  let total_year = 0;

  for (const session of sessions) {
    const endTime = new Date(session.end_time);
    if (endTime >= today) {
      total_day += session.duration;
    }
    if (endTime >= startOfWeek) {
      total_week += session.duration;
    }
    if (endTime >= startOfMonth) {
      total_month += session.duration;
    }
    if (endTime >= startOfYear) {
      total_year += session.duration;
    }
  }

  return { total_day, total_week, total_month, total_year };
};
