// const express = require('express');
// const router = express.Router();
// const Contact = require('../models/Contact');

// // POST - Submit contact form
// router.post('/', async (req, res) => {
//   try {
//     const { name, email, phone, message } = req.body;

//     // Validation
//     if (!name || !email || !phone || !message) {
//       return res.status(400).json({
//         success: false,
//         message: 'Please fill in all fields'
//       });
//     }

//     // Email validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) {
//       return res.status(400).json({
//         success: false,
//         message: 'Please provide a valid email address'
//       });
//     }

//     // Create new contact submission
//     const contact = new Contact({
//       name,
//       email,
//       phone,
//       message
//     });

//     await contact.save();

//     res.status(201).json({
//       success: true,
//       message: 'Thank you for contacting us! We will get back to you soon.',
//       data: contact
//     });
    
//   } catch (error) {
//     console.error('Contact form error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error submitting contact form',
//       error: error.message
//     });
//   }
// });

// // GET - Get all contact submissions (for admin)
// router.get('/', async (req, res) => {
//   try {
//     const contacts = await Contact.find().sort({ createdAt: -1 });
//     res.json({
//       success: true,
//       count: contacts.length,
//       data: contacts
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching contacts',
//       error: error.message
//     });
//   }
// });

// // GET - Get single contact by ID
// router.get('/:id', async (req, res) => {
//   try {
//     const contact = await Contact.findById(req.params.id);
    
//     if (!contact) {
//       return res.status(404).json({
//         success: false,
//         message: 'Contact not found'
//       });
//     }

//     res.json({
//       success: true,
//       data: contact
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching contact',
//       error: error.message
//     });
//   }
// });

// // PUT - Update contact status
// router.put('/:id', async (req, res) => {
//   try {
//     const { status } = req.body;
    
//     const contact = await Contact.findByIdAndUpdate(
//       req.params.id,
//       { status },
//       { new: true, runValidators: true }
//     );

//     if (!contact) {
//       return res.status(404).json({
//         success: false,
//         message: 'Contact not found'
//       });
//     }

//     res.json({
//       success: true,
//       message: 'Contact status updated',
//       data: contact
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Error updating contact',
//       error: error.message
//     });
//   }
// });

// // DELETE - Delete contact
// router.delete('/:id', async (req, res) => {
//   try {
//     const contact = await Contact.findByIdAndDelete(req.params.id);

//     if (!contact) {
//       return res.status(404).json({
//         success: false,
//         message: 'Contact not found'
//       });
//     }

//     res.json({
//       success: true,
//       message: 'Contact deleted successfully'
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Error deleting contact',
//       error: error.message
//     });
//   }
// });

// module.exports = router;



// backend/routes/contact.js
const express = require('express');
const router = express.Router();
const {
  submitContact,
  getAllContacts,
  getContactById,
  updateContactStatus,
  deleteContact,
  getContactStats
} = require('../controllers/contactController');

// @route   POST /api/contact
// @desc    Submit contact form
// @access  Public
router.post('/', submitContact);

// @route   GET /api/contact
// @desc    Get all contact submissions
// @access  Private (should add authentication middleware)
router.get('/', getAllContacts);

// @route   GET /api/contact/stats
// @desc    Get contact statistics
// @access  Private
router.get('/stats', getContactStats);

// @route   GET /api/contact/:id
// @desc    Get single contact by ID
// @access  Private
router.get('/:id', getContactById);

// @route   PUT /api/contact/:id
// @desc    Update contact status
// @access  Private
router.put('/:id', updateContactStatus);

// @route   DELETE /api/contact/:id
// @desc    Delete contact
// @access  Private
router.delete('/:id', deleteContact);

module.exports = router;