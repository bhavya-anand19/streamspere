import mongoose from 'mongoose';

const subTodoSchema = new mongoose.Schema(
    {
        content: {
            type: String,
            required: true,
        },
        completed: {
            type: Boolean,
            required: true,
            default: false,
        },
        todo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Todo',
            required: true,
        },

    },
    { timestamps: true }
);

export const SubTodo = mongoose.model('SubTodo', subTodoSchema);
