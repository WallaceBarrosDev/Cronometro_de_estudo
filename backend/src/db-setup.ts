import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const setupDatabase = async () => {
  const { DB_HOST, DB_USER, DB_PASSWORD, DB_NAME } = process.env;

  const connection = await mysql.createConnection({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
  });

  try {
    const schemaSql = fs.readFileSync(path.resolve(__dirname, '../database/schema.sql'), 'utf-8');
    const schemaStatements = schemaSql.split(/;\s*$/m).filter(statement => statement.length > 0);
    for (const statement of schemaStatements) {
      await connection.query(statement);
    }
    console.log('Database schema created successfully.');

    const sampleDataSql = fs.readFileSync(path.resolve(__dirname, '../database/sample-data.sql'), 'utf-8');
    const sampleDataStatements = sampleDataSql.split(/;\s*$/m).filter(statement => statement.length > 0);
    for (const statement of sampleDataStatements) {
      await connection.query(statement);
    }
    console.log('Sample data inserted successfully.');
  } catch (error) {
    console.error('Error setting up the database:', error);
  } finally {
    await connection.end();
  }
};

setupDatabase();
