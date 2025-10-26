// This is a mock database to be used in an environment where a real database is not available.
// It simulates the behavior of the mysql2 library.

const users = [
  { id: 1, name: 'Test User', email: 'test@example.com', password: 'password' },
];

const sessions: { id: number; user_id: number; start_time: Date; end_time: Date | null; duration: number; status: string; }[] = [
  { id: 1, user_id: 1, start_time: new Date('2023-10-26 10:00:00'), end_time: new Date('2023-10-26 10:50:00'), duration: 3000, status: 'stopped' },
  { id: 2, user_id: 1, start_time: new Date('2023-10-25 14:00:00'), end_time: new Date('2023-10-25 15:30:00'), duration: 5400, status: 'stopped' },
  { id: 3, user_id: 1, start_time: new Date('2023-10-24 09:00:00'), end_time: new Date('2023-10-24 11:00:00'), duration: 7200, status: 'stopped' },
];

const stats_cache = [
  { id: 1, user_id: 1, total_day: 0, total_week: 0, total_month: 0, total_year: 0 },
];

export const mockDb = {
  query: async (sql: string, values?: any[]) => {
    // This is a very simplified mock. It only handles the specific queries needed for this application.
    if (sql.startsWith('INSERT INTO sessions')) {
        if (!values) return [[]];
      const newSession = {
        id: sessions.length + 1,
        user_id: values[0],
        start_time: values[1],
        end_time: null,
        duration: 0,
        status: 'active',
      };
      sessions.push(newSession);
      return [{ insertId: newSession.id }];
    }
    if (sql.startsWith('UPDATE sessions')) {
        if (!values) return [[]];
      const sessionId = values[values.length - 1];
      const session = sessions.find(s => s.id === sessionId);
      if (session) {
        if (values.length > 1) {
          session.status = values[0];
        }
        if (values.length > 2) {
            session.end_time = values[1];
            session.duration = values[2];
        }
      }
    }
    if (sql.startsWith('SELECT')) {
        // Mock stats query
        return [stats_cache];
    }
    return [[]];
  },
  execute: async (sql: string, values?: any[]) => {
    return mockDb.query(sql, values);
  },
  end: async () => {},
};

export default {
  createConnection: async () => mockDb,
};
