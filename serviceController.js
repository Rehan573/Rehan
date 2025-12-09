const Service = require('../models/Service');
const Category = require('../models/Category');

// Add a new service
exports.addService = async (req, res) => {
  try {
    const serviceData = req.body;
    
    // Verify category exists
    const category = await Category.findById(serviceData.category);
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    const service = new Service(serviceData);
    await service.save();
    
    res.status(201).json({ 
      message: 'Service created successfully', 
      service 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all services with filters
exports.getAllServices = async (req, res) => {
  try {
    const { 
      category, 
      city, 
      minPrice, 
      maxPrice, 
      search,
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      order = 'desc'
    } = req.query;

    const query = { isActive: true };

    // Apply filters
    if (category) query.category = category;
    if (city) query['location.city'] = new RegExp(city, 'i');
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (search) {
      query.$text = { $search: search };
    }

    const sortOrder = order === 'desc' ? -1 : 1;
    const skip = (page - 1) * limit;

    const services = await Service.find(query)
      .populate('category', 'name icon')
      .populate('provider', 'name email phone')
      .sort({ [sortBy]: sortOrder })
      .limit(Number(limit))
      .skip(skip);

    const total = await Service.countDocuments(query);

    res.status(200).json({ 
      services,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get single service by ID
exports.getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id)
      .populate('category', 'name description icon')
      .populate('provider', 'name email phone profileImage')
      .populate('reviews.user', 'name profileImage');

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    res.status(200).json({ service });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get services by provider
exports.getServicesByProvider = async (req, res) => {
  try {
    const services = await Service.find({ provider: req.params.providerId })
      .populate('category', 'name icon');

    res.status(200).json({ services });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update service
exports.updateService = async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('category', 'name icon');

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    res.status(200).json({ 
      message: 'Service updated successfully', 
      service 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete service
exports.deleteService = async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    res.status(200).json({ message: 'Service deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Add review to service
exports.addReview = async (req, res) => {
  try {
    const { rating, comment, userId } = req.body;
    
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    // Check if user already reviewed
    const existingReview = service.reviews.find(
      review => review.user.toString() === userId
    );

    if (existingReview) {
      return res.status(400).json({ message: 'You have already reviewed this service' });
    }

    service.reviews.push({
      user: userId,
      rating,
      comment
    });

    service.calculateRating();
    await service.save();

    res.status(200).json({ 
      message: 'Review added successfully', 
      service 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get services by category
exports.getServicesByCategory = async (req, res) => {
  try {
    const services = await Service.find({ 
      category: req.params.categoryId,
      isActive: true 
    }).populate('provider', 'name email phone');

    res.status(200).json({ services });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Toggle service active status
exports.toggleServiceStatus = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    service.isActive = !service.isActive;
    await service.save();

    res.status(200).json({ 
      message: `Service ${service.isActive ? 'activated' : 'deactivated'} successfully`, 
      service 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};