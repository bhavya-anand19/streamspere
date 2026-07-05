import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
        },
        phoneNumber: {
            type: Number,
            unique: true,
            validate: {
                validator: function (v) {
                    return /^(?!0{10})\d{10}$/.test(v);
                    // Regex to check if the number is 10 digits : ^: start of string, (?!0{10}): not 10 zeros, \d: digit, {10}: exactly 10 digits, $: end of string
                },
                message: (props) => `${props.value} is not a valid 10-digit number`,
            },
        },
        username: {
            type: String,
            lowercase: true,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: [true, 'password is required'],
            minlength: [6, `Must be at least 6 characters`],
            maxlength: [20, 'Must not exceed 20 characters'],
        },

        isActive: Boolean,
    },
    {
        timestamps: true,
        // two fields: createdAt and updatedAt so plural.
    }
);

// Pre-save hook to hash the password before saving
userSchema.pre('save', async function (next) {

    // Only hash if the password is new or changed
    if (!this.isModified('password')) return next();

    try {
        const saltRounds = 10;
        this.password = await bcrypt.hash(this.password, saltRounds);
        next();
    } catch (err) {
        next(err);
    }
});

// Add a method to compare password during login
userSchema.methods.comparePassword = async function (candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
};

export const User = mongoose.model('User', userSchema);

// Isme mongoDB hmesha, User ko users kar dega (jo model ke andar hai).matlab first letter small and capital.
