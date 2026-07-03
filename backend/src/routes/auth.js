import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "../db.js";

const router = express.Router();

// ==========================================
// POST /api/auth/register - 使用者註冊
// ==========================================
router.post('/register', async (req, res) => {
    try {
        const { username, password, name } = req.body;

        if (!username || !password || !name) {
            return res.status(400).json({ message: '請填寫所有欄位' });
        }

        const [existing] = await pool.query(
            'SELECT id FROM users WHERE username = ?',
            [username]
        );
        if (existing.length > 0) {
            return res.status(409).json({ message: '此帳號已被註冊' });
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const [result] = await pool.query(
            'INSERT INTO users (username, password_hash, name) VALUES (?, ?, ?)',
            [username, passwordHash, name]
        );

        res.status(201).json({
            message: '註冊成功',
            userId: result.insertId,
        });
    } catch (err) {
        console.error('註冊失敗:', err);
        res.status(500).json({ message: '伺服器錯誤' });
    }
});

// ==========================================
// POST /api/auth/login - 使用者登入
// ==========================================
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: '請填寫帳號和密碼' });
        }

        const [users] = await pool.query(
            'SELECT * FROM users WHERE username = ?',
            [username]
        );
        if (users.length === 0) {
            return res.status(401).json({ message: '帳號或密碼錯誤' });
        }

        const user = users[0];
        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(401).json({ message: '帳號或密碼錯誤' });
        }

        const token = jwt.sign(
            { id: user.id, username: user.username, name: user.name },
            process.env.JWT_SECRET,
            { expiresIn: '8h' }
        );

        res.json({
            message: '登入成功',
            token,
            user: {
                id: user.id,
                username: user.username,
                name: user.name,
            },
        });
    } catch (err) {
        console.error('登入失敗:', err);
        res.status(500).json({ message: '伺服器錯誤' });
    }
});

export default router;
