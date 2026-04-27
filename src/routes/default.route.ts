import express from 'express';

export const defaultRouther = express.Router();

defaultRouther.all('/{*splat}', (_, res) => {
  res.status(501).send();
});

