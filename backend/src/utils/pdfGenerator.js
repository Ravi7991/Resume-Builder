const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const pdfDir = path.join(__dirname, '../../resume_pdfs');
if (!fs.existsSync(pdfDir)) fs.mkdirSync(pdfDir, { recursive: true });

const generatePDF = async (resumeData, resumeId) => {
  try {
    const browser = await puppeteer.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
    const page = await browser.newPage();

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; line-height: 1.6; color: #333; }
          h1 { color: #2c3e50; border-bottom: 3px solid #3498db; padding-bottom: 10px; }
          h2 { color: #34495e; margin-top: 20px; border-left: 4px solid #3498db; padding-left: 10px; }
          .section { margin-bottom: 20px; }
          .entry { margin-bottom: 15px; }
          .role { font-weight: bold; color: #2c3e50; }
          .company { font-style: italic; color: #7f8c8d; }
          .date { color: #95a5a6; font-size: 0.9em; }
          .header { text-align: center; margin-bottom: 20px; }
          .contact { text-align: center; color: #7f8c8d; margin-bottom: 10px; }
          ul { margin: 10px 0; padding-left: 20px; }
          .skills { display: flex; flex-wrap: wrap; gap: 10px; }
          .skill { background: #ecf0f1; padding: 5px 10px; border-radius: 3px; font-size: 0.9em; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>${resumeData.basic?.name || 'Resume'}</h1>
          <p class="contact">${resumeData.basic?.email || ''} | ${resumeData.basic?.phone || ''}</p>
          ${resumeData.basic?.headline ? `<p style="color: #3498db; font-style: italic;">${resumeData.basic.headline}</p>` : ''}
        </div>

        ${
          resumeData.basic?.summary
            ? `
          <div class="section">
            <h2>Professional Summary</h2>
            <p>${resumeData.basic.summary}</p>
          </div>
          `
            : ''
        }

        ${
          resumeData.experience && resumeData.experience.length
            ? `
          <div class="section">
            <h2>Experience</h2>
            ${resumeData.experience
              .map(
                (e) => `
              <div class="entry">
                <div class="role">${e.role || 'Position'}</div>
                <div class="company">${e.company || 'Company'}</div>
                <div class="date">${e.start || ''} - ${e.end || 'Present'}</div>
                ${e.description ? `<p>${e.description}</p>` : ''}
              </div>
            `
              )
              .join('')}
          </div>
          `
            : ''
        }

        ${
          resumeData.education && resumeData.education.length
            ? `
          <div class="section">
            <h2>Education</h2>
            ${resumeData.education
              .map(
                (ed) => `
              <div class="entry">
                <div class="role">${ed.degree || ''} in ${ed.field || ''}</div>
                <div class="company">${ed.school || ''}</div>
                <div class="date">${ed.graduationYear || ''}</div>
              </div>
            `
              )
              .join('')}
          </div>
          `
            : ''
        }

        ${
          resumeData.skills && resumeData.skills.length
            ? `
          <div class="section">
            <h2>Skills</h2>
            <div class="skills">
              ${resumeData.skills.map((s) => `<span class="skill">${s}</span>`).join('')}
            </div>
          </div>
          `
            : ''
        }

        ${
          resumeData.languages && resumeData.languages.length
            ? `
          <div class="section">
            <h2>Languages</h2>
            ${resumeData.languages.map((l) => `<p><strong>${l.language}:</strong> ${l.proficiency}</p>`).join('')}
          </div>
          `
            : ''
        }
      </body>
      </html>
    `;

    await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
    const filename = `resume_${resumeId}.pdf`;
    const filepath = path.join(pdfDir, filename);
    await page.pdf({ path: filepath, format: 'A4', printBackground: true });
    await browser.close();

    return { filename, filepath };
  } catch (error) {
    console.error('PDF generation error:', error);
    throw error;
  }
};

module.exports = { generatePDF };
