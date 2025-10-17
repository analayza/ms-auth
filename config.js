import { Client } from "pg";
import pkg from 'pg';
const { Pool } = pkg;


const dataBase = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'databaseauth',
  password: '1234',
  port: 5432,
});

dataBase.connect();

export default dataBase;