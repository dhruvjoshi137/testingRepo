const Volunteer = require("../models/Volunteer");

exports.createVolunteer = async (req, res) => {
  try {
    const { name, email, phone, skills, city, experience } = req.body;

    // Validation
    if (!name || !email || !phone) {
      return res
        .status(400)
        .json({ message: "Name, email, and phone are required" });
    }

    const volunteer = await Volunteer.create({
      name,
      email,
      phone,
      skills: skills || "",
      city: city || "",
      experience: experience || "beginner",
      status: "pending",
    });

    return res.status(201).json(volunteer);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create volunteer registration",
      error: error.message,
    });
  }
};

exports.getAllVolunteers = async (req, res) => {
  try {
    const volunteers = await Volunteer.find().sort({ createdAt: -1 });
    return res.status(200).json(volunteers);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch volunteers",
      error: error.message,
    });
  }
};

exports.searchVolunteers = async (req, res) => {
  try {
    const { query, status, experience } = req.query;
    let filter = {};

    if (query) {
      filter.$or = [
        { name: { $regex: query, $options: "i" } },
        { email: { $regex: query, $options: "i" } },
        { phone: { $regex: query, $options: "i" } },
        { skills: { $regex: query, $options: "i" } },
      ];
    }

    if (status) {
      filter.status = status;
    }

    if (experience) {
      filter.experience = experience;
    }

    const volunteers = await Volunteer.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(volunteers);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to search volunteers",
      error: error.message,
    });
  }
};

exports.getStatistics = async (req, res) => {
  try {
    const total = await Volunteer.countDocuments();
    const pending = await Volunteer.countDocuments({ status: "pending" });
    const approved = await Volunteer.countDocuments({ status: "approved" });
    const rejected = await Volunteer.countDocuments({ status: "rejected" });

    const byExperience = await Volunteer.aggregate([
      {
        $group: {
          _id: "$experience",
          count: { $sum: 1 },
        },
      },
    ]);

    return res.status(200).json({
      total,
      pending,
      approved,
      rejected,
      byExperience,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch statistics",
      error: error.message,
    });
  }
};

exports.approveVolunteer = async (req, res) => {
  try {
    const { id } = req.params;
    const volunteer = await Volunteer.findById(id);

    if (!volunteer) {
      return res.status(404).json({ message: "Volunteer not found" });
    }

    if (volunteer.status !== "pending") {
      return res.status(400).json({
        message: "Only pending registrations can be approved",
      });
    }

    volunteer.status = "approved";
    volunteer.approvalDate = new Date();
    await volunteer.save();

    return res.status(200).json(volunteer);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to approve volunteer",
      error: error.message,
    });
  }
};

exports.rejectVolunteer = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    const volunteer = await Volunteer.findById(id);

    if (!volunteer) {
      return res.status(404).json({ message: "Volunteer not found" });
    }

    if (volunteer.status !== "pending") {
      return res.status(400).json({
        message: "Only pending registrations can be rejected",
      });
    }

    volunteer.status = "rejected";
    volunteer.rejectionReason = reason || "";
    await volunteer.save();

    return res.status(200).json(volunteer);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to reject volunteer",
      error: error.message,
    });
  }
};

exports.updateVolunteer = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, skills, city, experience, notes } = req.body;

    const volunteer = await Volunteer.findById(id);

    if (!volunteer) {
      return res.status(404).json({ message: "Volunteer not found" });
    }

    if (name) volunteer.name = name;
    if (email) volunteer.email = email;
    if (phone) volunteer.phone = phone;
    if (skills !== undefined) volunteer.skills = skills;
    if (city !== undefined) volunteer.city = city;
    if (experience) volunteer.experience = experience;
    if (notes !== undefined) volunteer.notes = notes;

    await volunteer.save();

    return res.status(200).json(volunteer);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update volunteer",
      error: error.message,
    });
  }
};

exports.deleteVolunteer = async (req, res) => {
  try {
    const { id } = req.params;
    const volunteer = await Volunteer.findByIdAndDelete(id);

    if (!volunteer) {
      return res.status(404).json({ message: "Volunteer not found" });
    }

    return res.status(200).json({ message: "Volunteer deleted successfully" });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete volunteer",
      error: error.message,
    });
  }
};