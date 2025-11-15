const { Category, Service } = require('../models');

exports.createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: 'Category name required' });
    const cat = await Category.create({ name });
    return res.status(201).json(cat);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.listCategories = async (req, res) => {
  try {
    const categories = await Category.findAll();
    return res.json(categories);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const { name } = req.body;
    const cat = await Category.findByPk(categoryId);
    if (!cat) return res.status(404).json({ message: 'Category not found' });
    if (!name) return res.status(400).json({ message: 'Name is required' });
    cat.name = name;
    await cat.save();
    return res.json(cat);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.deleteCategoryIfEmpty = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const cat = await Category.findByPk(categoryId);
    if (!cat) return res.status(404).json({ message: 'Category not found' });
    const servicesCount = await Service.count({ where: { categoryId }});
    if (servicesCount > 0) return res.status(400).json({ message: 'Category not empty. Remove services first.' });
    await cat.destroy();
    return res.json({ message: 'Category deleted' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
