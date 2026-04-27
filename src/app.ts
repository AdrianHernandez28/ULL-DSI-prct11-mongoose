import express from 'express';
import './db/mongoose.js';
import { bookRouther } from './routes/book.route.js';
import { defaultRouther } from './routes/default.route.js';

export const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(bookRouther);
app.use(defaultRouther);


app.listen(port, () => {
    console.log(`Server is up on port ${port}`)
});