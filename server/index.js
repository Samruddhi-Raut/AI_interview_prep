import express, { response } from 'express';
import dotenv from 'dotenv';
import connectDb from './config/connectDb.js';
dotenv.config();    

const app = express();

const port = process.env.PORT || 6000;

app.get('/', (req, res) => {
  return res.json({ message: 'Server Started' });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`)
    connectDb();
})