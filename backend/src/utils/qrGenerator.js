const QRCode = require('qrcode');
const path = require('path');
const fs = require('fs');

const qrDir = path.join(__dirname, '../../qrcodes');
if (!fs.existsSync(qrDir)) fs.mkdirSync(qrDir, { recursive: true });

const generateQRCode = async (data, resumeId) => {
  try {
    const filename = `qr_${resumeId}.png`;
    const filepath = path.join(qrDir, filename);
    await QRCode.toFile(filepath, data);
    return { filename, filepath };
  } catch (error) {
    console.error('QR code generation error:', error);
    throw error;
  }
};

const generateQRCodeDataURL = async (data) => {
  try {
    const dataUrl = await QRCode.toDataURL(data);
    return dataUrl;
  } catch (error) {
    console.error('QR code data URL generation error:', error);
    throw error;
  }
};

module.exports = { generateQRCode, generateQRCodeDataURL };
