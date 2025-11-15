const { Service, Category, ServicePriceOption } = require('../models');
const { Op } = require('sequelize');

exports.createService = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const { name, type, priceOptions } = req.body;
    const category = await Category.findByPk(categoryId);
    if (!category) return res.status(404).json({ message: 'Category not found' });
    if (!name) return res.status(400).json({ message: 'Service name required' });
    const svc = await Service.create({ name, type: type || 'Normal', categoryId });
    // priceOptions expected as array [{duration, price, type}]
    if (Array.isArray(priceOptions) && priceOptions.length) {
      const toCreate = priceOptions.map(po => ({ ...po, serviceId: svc.id }));
      await ServicePriceOption.bulkCreate(toCreate);
    }
    const created = await Service.findByPk(svc.id, { include: ServicePriceOption });
    return res.status(201).json(created);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.listServices = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const category = await Category.findByPk(categoryId);
    if (!category) return res.status(404).json({ message: 'Category not found' });
    const services = await Service.findAll({
      where: { categoryId },
      include: ServicePriceOption
    });
    return res.json(services);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.updateService = async (req, res) => {
  try {
    const { categoryId, serviceId } = req.params;
    const { name, type, priceOptions } = req.body;
    const service = await Service.findOne({ where: { id: serviceId, categoryId }});
    if (!service) return res.status(404).json({ message: 'Service not found' });
    if (name) service.name = name;
    if (type) service.type = type;
    await service.save();
    // Price options handling: we'll remove all previous and add new ones if provided
    if (Array.isArray(priceOptions)) {
      await ServicePriceOption.destroy({ where: { serviceId: service.id }});
      const toCreate = priceOptions.map(po => ({ ...po, serviceId: service.id }));
      if (toCreate.length) await ServicePriceOption.bulkCreate(toCreate);
    }
    const updated = await Service.findByPk(service.id, { include: ServicePriceOption });
    return res.json(updated);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.deleteService = async (req, res) => {
  try {
    const { categoryId, serviceId } = req.params;
    const service = await Service.findOne({ where: { id: serviceId, categoryId }});
    if (!service) return res.status(404).json({ message: 'Service not found' });
    await service.destroy();
    return res.json({ message: 'Service deleted' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
