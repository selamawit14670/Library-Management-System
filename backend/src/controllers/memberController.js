const prisma = require("../config/prisma");

// ==========================================
// GET ALL MEMBERS
// GET /api/members
// ==========================================

const getMembers = async (req, res) => {
  try {
    const members = await prisma.member.findMany({
      orderBy: {
        id: "asc",
      },
    });

    res.status(200).json({
      success: true,
      count: members.length,
      data: members,
    });
  } catch (error) {
    console.error("Get members error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch members",
    });
  }
};

// ==========================================
// GET ONE MEMBER
// GET /api/members/:id
// ==========================================

const getMemberById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const member = await prisma.member.findUnique({
      where: {
        id: id,
      },
      include: {
        borrowings: {
          include: {
            book: true,
          },
        },
      },
    });

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    res.status(200).json({
      success: true,
      data: member,
    });
  } catch (error) {
    console.error("Get member error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch member",
    });
  }
};

// ==========================================
// CREATE MEMBER
// POST /api/members
// ==========================================

const createMember = async (req, res) => {
  try {
    const {
      fullName,
      studentId,
      phone,
      email,
      department,
      registrationDate,
      status,
    } = req.body;

    // Validate required fields
    if (
      !fullName ||
      !studentId ||
      !phone ||
      !email ||
      !department
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Full name, student ID, phone, email and department are required",
      });
    }

    // Check duplicate student ID
    const existingStudent = await prisma.member.findUnique({
      where: {
        studentId: studentId,
      },
    });

    if (existingStudent) {
      return res.status(409).json({
        success: false,
        message: "A member with this student ID already exists",
      });
    }

    // Create member
    const newMember = await prisma.member.create({
      data: {
        fullName,
        studentId,
        phone,
        email,
        department,

        registrationDate: registrationDate
          ? new Date(registrationDate)
          : new Date(),

        status: status || "Active",
      },
    });

    res.status(201).json({
      success: true,
      message: "Member registered successfully",
      data: newMember,
    });
  } catch (error) {
    console.error("Create member error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create member",
    });
  }
};

// ==========================================
// UPDATE MEMBER
// PUT /api/members/:id
// ==========================================

const updateMember = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const {
      fullName,
      studentId,
      phone,
      email,
      department,
      registrationDate,
      status,
    } = req.body;

    // Check member exists
    const existingMember = await prisma.member.findUnique({
      where: {
        id: id,
      },
    });

    if (!existingMember) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    // Check duplicate student ID
    if (studentId && studentId !== existingMember.studentId) {
      const duplicateStudent = await prisma.member.findUnique({
        where: {
          studentId: studentId,
        },
      });

      if (duplicateStudent) {
        return res.status(409).json({
          success: false,
          message: "Another member already uses this student ID",
        });
      }
    }

    const updatedMember = await prisma.member.update({
      where: {
        id: id,
      },
      data: {
        ...(fullName !== undefined && { fullName }),
        ...(studentId !== undefined && { studentId }),
        ...(phone !== undefined && { phone }),
        ...(email !== undefined && { email }),
        ...(department !== undefined && { department }),

        ...(registrationDate !== undefined && {
          registrationDate: new Date(registrationDate),
        }),

        ...(status !== undefined && { status }),
      },
    });

    res.status(200).json({
      success: true,
      message: "Member updated successfully",
      data: updatedMember,
    });
  } catch (error) {
    console.error("Update member error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update member",
    });
  }
};

// ==========================================
// DELETE MEMBER
// DELETE /api/members/:id
// ==========================================

const deleteMember = async (req, res) => {
  try {
    const id = Number(req.params.id);

    // Check member
    const member = await prisma.member.findUnique({
      where: {
        id: id,
      },
    });

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    // Check active borrowings
    const activeBorrowings = await prisma.borrowing.count({
      where: {
        memberId: id,
        returnDate: null,
      },
    });

    if (activeBorrowings > 0) {
      return res.status(400).json({
        success: false,
        message:
          "Cannot delete member because they have active borrowed books",
      });
    }

    const deletedMember = await prisma.member.delete({
      where: {
        id: id,
      },
    });

    res.status(200).json({
      success: true,
      message: "Member deleted successfully",
      data: deletedMember,
    });
  } catch (error) {
    console.error("Delete member error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete member",
    });
  }
};

// ==========================================
// SEARCH MEMBERS
// GET /api/members/search?q=...
// ==========================================

const searchMembers = async (req, res) => {
  try {
    const query = req.query.q?.trim();

    if (!query) {
      return res.status(400).json({
        success: false,
        message: "Search query is required",
      });
    }

    const members = await prisma.member.findMany({
      where: {
        OR: [
          {
            fullName: {
              contains: query,
              mode: "insensitive",
            },
          },
          {
            studentId: {
              contains: query,
              mode: "insensitive",
            },
          },
          {
            email: {
              contains: query,
              mode: "insensitive",
            },
          },
          {
            department: {
              contains: query,
              mode: "insensitive",
            },
          },
        ],
      },
      orderBy: {
        id: "asc",
      },
    });

    res.status(200).json({
      success: true,
      count: members.length,
      data: members,
    });
  } catch (error) {
    console.error("Search members error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to search members",
    });
  }
};

module.exports = {
  getMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember,
  searchMembers,
};