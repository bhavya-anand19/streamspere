import mongoose from 'mongoose';

const todoSchema = new mongoose.Schema(
    {
        content: {
            type: String,
            required: true,
        },
        completed: {
            type: Boolean,
            default: false,
        },
        subTodo: {
            type: Boolean,
            required: true,
            default: false,
        },

        subTodos: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'subTodo',
            },
        ],

        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Category',
            required: true,
        },

        target: {
            type: Date,
            required: true,
        },
        label: {
            type: String,
            required: true,
            enum: ['Important', 'Very Important', 'Less Important'],
            default: 'Important',
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
    },
    { timestamps: true }
);


// This validation ensures that if subTodo is false, the subTodos array must be empty.
todoSchema.path('subTodos').validate(function (value) {
    if (!this.subTodo && value && value.length > 0) {
        return false;
    }
    return true;
}, 'SubTodos are only allowed if subTodo is true');


export const Todo = mongoose.model('Todo', todoSchema);
