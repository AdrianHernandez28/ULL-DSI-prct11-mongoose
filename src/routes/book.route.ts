import express from 'express';
import { Book } from '../models/book.model.js';

export const bookRouther = express.Router();

// bookRouther.get('/book', (req, res) => {
//   const authorFilter = req.query.author ? { author: req.query.author.toString() } : {}
//   const genreFilter = req.query.genre ? { genre: req.query.genre.toString() } : {}

//   Book.find(authorFilter)
//   .then((books) => {
//     if (books.length === 0) {
//       res.status(404).send({
//         error: `El libro del author: ${req.query.author?.toString()}`
//       });
//     } else {
//       res.status(200).send(books);
//     }
//   })
//   .catch((err) => {
//     res.status(500).send(err);
//   });
// });

bookRouther.get('/book/:id', (req, res) => {
    Book.findById(req.params.id).then((book) => {
      if (!book) {
        res.status(404).send({
          error: 'Libro no encontrado',
        });
      } else {
        res.status(200).send(book);
      }
    })
    .catch((err) => {
      res.status(500).send(err);
    })
});

bookRouther.post('/book', (req, res) => {
    if (!req.body) {
        res.status(400).send({
            error: "El body no ha sido enviado",
        });
    } else {
      const book = new Book(req.body);
      book.save().then(book => {
        res.status(200).send(book);
      })
      .catch(err => {
        res.status(500).send(err);
      });  
    }
})

bookRouther.patch('/book/:id', (req, res) => {
    if (!req.body) {
        res.status(400).send({
            error: "El body no ha sido enviado",
        });
    } else {
        const allowedUpdates = ['title', 'author', 'genre', 'year', 'pages', 'available', 'rating'];
        const actualUpdates = Object.keys(req.body);
        const isValidUpdate = actualUpdates.every((update) => allowedUpdates.includes(update));
        if (!isValidUpdate) {
            res.status(400).send({
                error: "No se puede realizar la actualización",
            });
        } else {
            Book.findByIdAndUpdate(req.params.id, req.body, {
                new: true,
                runValidators: true,
            }).then((book) => {
                if (!book) {
                    res.status(404).send({
                        error: "book not found",
                    });
                } else {
                    res.status(200).send(book);
                }
            })
            .catch((err) => {
                res.status(400).send({
                    error: err.message,
                });
            })
        }
    }
});

bookRouther.delete('/book/:id', (req, res) => {
    Book.findByIdAndDelete(req.params.id, {
        new: true,
        runValidators: true,
    }).then(book => {
        if (!book) {
            res.status(404).send({
                error: "Libro no encontrado",
            });
        } else {
            res.status(200).send(book);
        }
    })
    .catch(err => {
        res.status(500).send(err);
    });
})