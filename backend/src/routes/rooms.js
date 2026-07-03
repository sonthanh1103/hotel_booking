import express from "express";
import pool from "../db.js";
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// ==========================================
// GET /api/rooms - 取得所有可用房間
// (此 API 已完成，提供給前端訂房表單使用)
// ==========================================
router.get('/', authMiddleware, async (req, res) => {
    try {
        const [rooms] = await pool.query(
            "SELECT * FROM rooms WHERE status = 'available' ORDER BY room_number"
        );
        res.json({ success: true, rooms });
    } catch (err) {
        console.error('取得房間失敗:', err);
        res.status(500).json({ message: '伺服器錯誤' });
    }
});

export default router;
