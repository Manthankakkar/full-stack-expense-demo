const { Op } = require('sequelize');
const Expense = require('../models/expense');
const Download = require('../models/download');
const { uploadBufferGetSignedUrl } = require('../services/s3');

// Make CSV from rows
function toCSV(rows) {
  const header = ['Date','Category','Description','Amount'];
  const lines = rows.map(r => {
    const date = (r.createdAt ?? r.date ?? new Date()).toISOString().slice(0,10);
    const cat = r.category ?? '';
    const desc = (r.description ?? '').replace(/\r?\n/g,' ').replace(/"/g,'""');
    const amt = r.expenseamount ?? r.amount ?? 0;
    return `"${date}","${cat}","${desc}",${amt}`;
  });
  return [header.join(','), ...lines].join('\n');
}

// GET /api/premium/reports?range=daily|weekly|monthly   (optional aggregation preview)
exports.getReport = async (req, res) => {
  try {
    const userId = req.existing.id;
    const { range } = req.query; // optional if you also want on-screen summary

    // For this deliverable we return raw rows; you can aggregate on FE if needed
    const expenses = await Expense.findAll({
      where: { userId },
      order: [['createdAt','DESC']]
    });

    return res.status(200).json(expenses);
  } catch (e) {
    return res.status(500).json({ message: 'Failed to fetch report', error: e.message });
  }
};

// POST /api/premium/export   -> uploads CSV of ALL expenses to S3 and returns a URL
exports.exportAllExpenses = async (req, res) => {
  try {
    const userId = req.existing.id;

    const expenses = await Expense.findAll({
      where: { userId },
      order: [['createdAt','DESC']]
    });

    if (!expenses.length) {
      return res.status(400).json({ message: 'No expenses to export' });
    }

    const csv = toCSV(expenses.map(e => e.toJSON()));
    const buffer = Buffer.from(csv, 'utf-8');

    const ts = new Date().toISOString().replace(/[:.]/g,'-');
    const fileName = `expenses_${userId}_${ts}.csv`;
    const key = `exports/user-${userId}/${fileName}`;

    const signedUrl = await uploadBufferGetSignedUrl({
      buffer,
      key,
      contentType: 'text/csv',
      expiresIn: 60 * 60 // 1 hour link
    });

    // Save history
    await Download.create({
      userId,
      fileName,
      fileUrl: signedUrl
    });

    return res.status(200).json({ url: signedUrl, fileName });
  } catch (e) {
    return res.status(500).json({ message: 'Export failed', error: e.message });
  }
};

// GET /api/premium/history  -> list previously generated files (latest first)
exports.getDownloadHistory = async (req, res) => {
  try {
    const userId = req.existing.id;
    const rows = await Download.findAll({
      where: { userId },
      order: [['createdAt','DESC']]
    });
    return res.status(200).json(rows);
  } catch (e) {
    return res.status(500).json({ message: 'Failed to fetch history', error: e.message });
  }
};
