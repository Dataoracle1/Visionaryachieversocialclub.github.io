const Event = require('../models/Event');
const Member = require('../models/Member');

// Create event
exports.createEvent = async (req, res) => {
  try {
    const event = new Event(req.body);
    await event.save();

    res.status(201).json({
      success: true,
      message: 'Event created successfully',
      data: event
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating event',
      error: error.message
    });
  }
};

// Get all events
exports.getAllEvents = async (req, res) => {
  try {
    const events = await Event.find()
      .populate('registeredMembers', 'fullName email')
      .sort({ date: 1 });

    res.json({
      success: true,
      count: events.length,
      data: events
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching events',
      error: error.message
    });
  }
};

// RSVP to event
exports.rsvpEvent = async (req, res) => {
  try {
    const { eventId, memberId } = req.body;

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Check if already registered
    if (event.registeredMembers.includes(memberId)) {
      return res.status(400).json({
        success: false,
        message: 'Already registered for this event'
      });
    }

    // Check capacity
    if (event.capacity && event.registeredMembers.length >= event.capacity) {
      return res.status(400).json({
        success: false,
        message: 'Event is full'
      });
    }

    event.registeredMembers.push(memberId);
    await event.save();

    res.json({
      success: true,
      message: 'RSVP successful',
      data: event
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error processing RSVP',
      error: error.message
    });
  }
};