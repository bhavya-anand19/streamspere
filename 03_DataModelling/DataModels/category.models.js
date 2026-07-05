import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
    {
        title: {
            type: String,
            unique: true,
            required: true,
        },
        completed: {
            type: Boolean,
            default: false,
        },
        color: {
            type: String,
            required: true,
        },
        icon: {
            type: String,
            required: true,
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            // whi reference me dena hai jo model me diya ho.
        },
        todos: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Todo' }],
        // Array of Todos 
    },
    { timestamps: true }
);

export const Category = mongoose.model('Category', categorySchema);
