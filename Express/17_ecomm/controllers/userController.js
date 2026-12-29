const asyncHandler = require('../utils/asyncHandler');
const userService = require('../services/userService');

const getAllUsers = asyncHandler(async (req, res) => {
    res.send(userService.getAllUsers());
});

const addUser = asyncHandler(async (req, res) => {
    res.send(userService.addUser(req.body));
});

const getUserById = asyncHandler(async (req, res) => {
    res.send(userService.getUserById(req.params.id));
});

module.exports = {
    getAllUsers,
    addUser,
    getUserById
};
