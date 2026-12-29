const AppError = require('../utils/AppError');
const { users } = require('../models/userModel');

const validateId = (id) => {
    if (!/^\d+$/.test(String(id))) {
        throw new AppError('Invalid user ID', 400);
    }
};

const getAllUsers = () => {
    return 'Fetching all users';
};

const addUser = (user) => {
    if (!user || !user.name) {
        throw new AppError('User name is required', 400);
    }
    users.push(user);
    return 'Adding a new user';
};

const getUserById = (id) => {
    validateId(id);
    return `Fetching user with ID: ${id}`;
};

module.exports = {
    getAllUsers,
    addUser,
    getUserById
};
