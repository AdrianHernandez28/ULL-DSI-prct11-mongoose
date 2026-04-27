import { Document, model, Schema } from 'mongoose';
import validator from 'validator';

interface BookDocumentInterface extends Document {
    title: string;
    author: string;
    genre: string;
    year: number;
    isbn: string;
    pages: number;
    available: boolean;
    rating: number;
}

const BookSchema = new Schema<BookDocumentInterface>({
    title: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    author: {
      type: String,
      required: true,
      trim: true
    }, 
    genre: {
      type: String,
      required: true,
      enum: ['Fiction', 'Non-Fiction', 'Science', 'History', 'Fantasy', 'Biography']
    },
    year: {
      type: Number,
      required: true,
      validate: (value: number) => {
        const newDate = new Date();
        if (!((1000 < value) && (value < newDate.getFullYear()))) {
          throw new Error('La fecha debe estar entre el año 1000 y el año actual');
        } 
      }
    },
    isbn: {
      type: String,
      required: true, 
      unique: true,
      validate: {
        validator: (value) => validator.isISBN(value),
        message: props => `${props.value} no es un ISBN válido.`
      }
    },
    pages: {
      type: Number,
      required: true,
      validate: (value: number)  =>{
        if (value < 0) {
          throw new Error('El número de páginas debe ser un entero positivo');
        }
      }
    },
    available: {
      type: Boolean,
      required: true,
      default: true
    },
    rating: {
      type: Number,
      required: false,
      validate: (value: number) => {
        if ((value < 0) || (value > 5)) {
          throw new Error('El valor del rating debe estar entre 0 y 5');
        }
      }
    }
});

export const Book = model<BookDocumentInterface>('Book', BookSchema);