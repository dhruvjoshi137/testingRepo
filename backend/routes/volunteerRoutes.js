const express = require("express");
const {
  createVolunteer,
  getAllVolunteers,
  searchVolunteers,
  getStatistics,
  approveVolunteer,
  rejectVolunteer,
  updateVolunteer,
  deleteVolunteer,
} = require("../controllers/volunteerController");

const router = express.Router();

router.post("/", createVolunteer);
router.get("/", getAllVolunteers);
router.get("/search", searchVolunteers);
router.get("/stats", getStatistics);
router.put("/:id", updateVolunteer);
router.put("/:id/approve", approveVolunteer);
router.put("/:id/reject", rejectVolunteer);
router.delete("/:id", deleteVolunteer);

module.exports = router;