import 'dotenv/config'
import postgres from 'postgres'

const { DB_HOST, DB_PASSWORD, DB_USER, DB_PORT, DB_NAME } = process.env;
const URL = `postgres://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}`;

export const sql = postgres(URL);