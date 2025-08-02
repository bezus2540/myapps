const express = require('express');
const router = express.Router();
const tokenVerify = require('../middlewares/tokenHandle'); // ดึง middleware มาใช้เฉพาะจุด

const shops = [
  { id: 1, name: 'Graph Cafe', province: 'เชียงใหม่' , distruct: 'เมืองเชียงใหม่' },
  { id: 2, name: 'Ristr8to ', province: 'เชียงใหม่' }
];

// ✅ ต้อง login ถึงจะได้ข้อมูลทั้งหมด
router.get('/', tokenVerify, (req, res) => {
  res.json(shops);
});

// ✅ เข้าได้แม้ไม่ login (subpath)
router.get('/name', (req, res) => {
  const names = shops.map(shop => shop.name);
  res.json(names);
});

module.exports = router;
