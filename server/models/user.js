const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const SALT_ROUNDS = 12;
const PASSWORD_HASH_PATTERN = /^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/;

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
            minlength: 2,
            maxlength: 50
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            lowercase: true,
            trim: true,
            maxlength: [254, "Email must be 254 characters or fewer"],
            match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Email must be a valid email address"]
        },

        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: 8,
            select: false,
            validate: {
                validator: (value) => !PASSWORD_HASH_PATTERN.test(value),
                message: "Password must be provided in plain text"
            }
        }
    },
    {
        timestamps: true
    }
);

userSchema.index({ email: 1 }, { unique: true });

userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;

    if (PASSWORD_HASH_PATTERN.test(this.password)) {
        throw new Error("Password must be provided in plain text");
    }

    this.password = await bcrypt.hash(this.password, SALT_ROUNDS);
});

userSchema.methods.comparePassword = async function (candidatePassword) {
    if (typeof this.password !== "string") {
        throw new Error("Password is not selected; query with +password to compare it");
    }

    return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
