const Pet = require("../models/Pet");

exports.createPet = async (req, res) => {
  console.log(req.body);
  try {
    const imageUrl = req.imageUrl || "";
    const pet = await Pet.create({
      ...req.body,
      ownerId: req.user.id,
      imageUrl: imageUrl
    });
    res.status(201).json(pet);
  } catch (err) {
    res.status(500).json({ message: "Failed to create pet" });
  }
};

exports.updatePet = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };

    console.log(updateData)

    if (req.imageUrl) {
      updateData.imageUrl = req.imageUrl;
    }

    const pet = await Pet.findOne({ _id: id, ownerId: req.user.id });

    if (!pet) {
      return res.status(404).json({
        message: "Pet not found or you don't have permission to update it"
      });
    }

    const updatedPet = await Pet.findByIdAndUpdate(id, updateData, {
      new: true
    });

    res.json(updatedPet);
  } catch (err) {
    res.status(500).json({ message: "Failed to update pet" });
  }
};

exports.deletePet = async (req, res) => {
  try {
    const { id } = req.params;

    // Find the pet and verify ownership
    const pet = await Pet.findOne({ _id: id, ownerId: req.user.id });

    if (!pet) {
      return res.status(404).json({
        message: "Pet not found or you don't have permission to delete it"
      });
    }

    await Pet.findByIdAndDelete(id);
    res.json({ message: "Pet deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete pet" });
  }
};

exports.getMyPets = async (req, res) => {
  try {
    const pets = await Pet.find({ ownerId: req.user.id });
    res.json(pets);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch pets" });
  }
};

exports.getAllPets = async (req, res) => {
  try {
    const pets = await Pet.find();
    res.json(pets);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch all pets" });
  }
};

exports.getAPets = async (req, res) => {
  const { id } = req.params;
  try {
    const pet = await Pet.findById(id);

    if (!pet) {
      return res.status(404).json({ message: "Pet not found" });
    }

    res.json(pet);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch all pets" });
  }
};
