import { connect } from 'mongoose';
import { config } from 'dotenv';
import { green, red } from 'colors';

config();

const { URL_MONGO_DB_ATLAS } = process.env;

const URL_DATABASE = URL_MONGO_DB_ATLAS || 'mongodb://localhost:27017/mart-mvp';

export const ConnectionDB = async () => {
  try {
    await connect(URL_DATABASE);
    console.log(green('[DB] connected'));
    console.log('');
  } catch (error: any) {
    console.log(red('● Disconnected to db'), error.message);
  }
};
