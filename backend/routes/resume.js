const express = require('express');
const router = express.Router();
const Resume = require('../models/Resume');
const generatePdfBuffer = require('../utils/pdf');

// Create a new resume (creates first version)
router.post('/', async (req, res) => {
  try {
    const data = req.body;
    const resume = new Resume({
      name: data.name || (data.basic && data.basic.name),
      phone: data.phone,
      email: data.email,
      latest: data,
      versions: [{ data }]
    });
    await resume.save();
    res.json(resume);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a new version
router.put('/:id/version', async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const resume = await Resume.findById(id);
    if (!resume) return res.status(404).send('Not found');
    resume.versions.push({ data });
    resume.latest = data;
    await resume.save();
    res.json(resume);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Add comment
router.post('/:id/comment', async (req, res) => {
  try {
    const { id } = req.params;
    const { text, author } = req.body;
    const resume = await Resume.findById(id);
    if (!resume) return res.status(404).send('Not found');
    resume.comments.push({ text, author });
    await resume.save();
    res.json(resume);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Get resume
router.get('/:id', async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);
    if (!resume) return res.status(404).send('Not found');
    res.json(resume);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// List
router.get('/', async (req, res) => {
  try {
    const all = await Resume.find().sort({ createdAt: -1 }).limit(50);
    res.json(all);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Generate PDF for a resume id (from latest data)
router.get('/:id/pdf', async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);
    if (!resume) return res.status(404).send('Not found');
    const html = `
      <html>
      <head>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <style>body{font-family: Arial, sans-serif;padding:20px}h1{color:#111}</style>
      </head>
      <body>
        <h1>${resume.latest.basic?.name || resume.name || 'Unnamed'}</h1>
        <p>${resume.latest.basic?.headline || ''}</p>
        <h3>Contact</h3>
        <p>${resume.latest.basic?.phone || resume.phone || ''} — ${resume.latest.basic?.email || resume.email || ''}</p>
        <h3>Summary</h3>
        <p>${resume.latest.summary || ''}</p>
        <h3>Experience</h3>
        <div>
          ${(resume.latest.experience || []).map(e=>`<div><strong>${e.role}</strong> — ${e.company}<br/>${e.start} - ${e.end || 'Present'}<p>${e.description||''}</p></div>`).join('')}
        </div>
      </body>
      </html>
    `;
    const buffer = await generatePdfBuffer(html);
    res.set({ 'Content-Type': 'application/pdf', 'Content-Length': buffer.length });
    res.send(buffer);
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }); }
});

module.exports = router;
