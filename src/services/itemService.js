const Item = require('../models/item');

function create(data) {
  return Item.create({ name: data.name, description: data.description });
}

function getAll() {
  return Item.find();
}

function getById(id) {
  return Item.findById(id);
}

function update(id, data) {
  const updateData = {};

  if (data.name !== undefined) updateData.name = data.name;
  if (data.description !== undefined) updateData.description = data.description;

  return Item.findByIdAndUpdate(id, { $set: updateData }, { new: true, runValidators: true });
}

function remove(id) {
  return Item.findByIdAndDelete(id);
}

module.exports = { create, getAll, getById, update, delete: remove };
