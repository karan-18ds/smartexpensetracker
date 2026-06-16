import Group from "../models/Group.js";

// Create Group
export const createGroup = async (req, res) => {
  try {
    const { name } = req.body;

    const group = await Group.create({
      name,
      createdBy: req.user._id,
      members: [req.user._id],
    });

    res.status(201).json(group);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get My Groups
export const getMyGroups = async (req, res) => {
  try {
    const groups = await Group.find({
      members: req.user._id,
    });

    res.json(groups);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


export const joinGroup = async (req, res) => {
  try {
    const group = await Group.findById(
      req.params.groupId
    );

    if (!group) {
      return res.status(404).json({
        message: "Group not found",
      });
    }

    if (
      group.members.includes(req.user._id)
    ) {
      return res.status(400).json({
        message: "Already a member",
      });
    }

    group.members.push(req.user._id);

    await group.save();

    res.json({
      message: "Joined group successfully",
      group,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


export const getGroupById = async (req, res) => {
  try {
    const group = await Group.findById(
      req.params.id
    ).populate(
      "members",
      "name email"
    );

    if (!group) {
      return res.status(404).json({
        message: "Group not found",
      });
    }

    res.json(group);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};