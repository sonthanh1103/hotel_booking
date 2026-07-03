
import express from "express";
import pool from "../db.js";
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// ==========================================
// ★★★ 以下是你需要完成的部分 ★★★
//
// 請完成訂房的 CRUD API：
//   C - Create (新增訂房)
//   R - Read   (查詢訂房)
//   U - Update (修改訂房)
//   D - Delete (刪除/取消訂房)
//
// 所有路由都需要通過 authMiddleware 驗證
// 你可以透過 req.user.id 取得目前登入的使用者 ID
//
// 資料庫表結構 (bookings):
//   id            - INT (自動遞增主鍵)
//   user_id       - INT (訂房者，關聯 users.id)
//   room_id       - INT (房間，關聯 rooms.id)
//   guest_name    - VARCHAR(100) (入住旅客姓名)
//   check_in_date - DATE (入住日期)
//   check_out_date- DATE (退房日期)
//   amount        - DECIMAL(10,2) (訂房總金額)
//   status        - ENUM('confirmed','cancelled') (訂單狀態)
//   created_at    - TIMESTAMP
//   updated_at    - TIMESTAMP
// ==========================================

// ------------------------------------------
// TODO 1: GET /api/bookings - 取得目前使用者的所有訂房記錄
// ------------------------------------------
// 提示：
//   - 使用 authMiddleware 來保護此路由
//   - 用 req.user.id 篩選只屬於此使用者的訂房
//   - 建議 JOIN rooms 表來取得房號和房型資訊
//   - 按建立時間倒序排列 (ORDER BY b.created_at DESC)
//
// SQL 參考：
//   SELECT b.*, r.room_number, r.room_type
//   FROM bookings b
//   JOIN rooms r ON b.room_id = r.id
//   WHERE b.user_id = ?
//   ORDER BY b.created_at DESC
//
// 回傳格式： res.json(rows)
// ------------------------------------------
router.get('/', authMiddleware, async (req, res) => {
    try {
        const user_id = req.user.id;

        const [rows] = await pool.query(`
            SELECT b.*, r.room_number, r.room_type
            FROM bookings b
            JOIN rooms r ON b.room_id = r.id
            WHERE b.user_id = ?
            ORDER BY b.created_at DESC`,
            [user_id]
        )

        res.json({
            success: true,
            rows,
        })

    } catch (error) {
        res.status(500).json({ success: false, message: '伺服器錯誤' });
    }
});

// ------------------------------------------
// TODO 2: POST /api/bookings - 新增訂房
// ------------------------------------------
// 提示：
//   - 從 req.body 取得: room_id, guest_name, check_in_date, check_out_date, amount
//   - user_id 從 req.user.id 取得（不需要前端傳
//   - 記得驗證必填欄位是否都有值
//   - check_in_date 必須早於 check_out_date
//
// SQL 參考：
//   INSERT INTO bookings (user_id, room_id, guest_name, check_in_date, check_out_date, amount)
//   VALUES (?, ?, ?, ?, ?, ?)
//
// 成功回傳： res.status(201).json({ message: '訂房成功', bookingId: result.insertId })
// ------------------------------------------
router.post('/', authMiddleware, async (req, res) => {
    try {

        const { room_id, guest_name, check_in_date, check_out_date, amount } = req.body;
        const user_id = req.user.id;

        if (!room_id || !guest_name || !check_in_date || !check_out_date || !amount) {
            return res.status(400).json({
                success: false,
                message: '所有欄位皆為必填，不能為空。'
            })
        }

        if (new Date(check_in_date) > new Date(check_out_date)) {
            return res.status(400).json({
                success: false,
                message: '入住日期必須早於退房日期'
            })
        }

        const [result] = await pool.query(`
            INSERT INTO bookings (user_id, room_id, guest_name, check_in_date, check_out_date, amount)
            VALUES (?, ?, ?, ?, ?, ?) `,
            [user_id, room_id, guest_name, check_in_date, check_out_date, amount]
        )

        res.status(201).json({
            success: true,
            message: '訂房成功',
            bookingId: result.insertId
        })
    } catch (error) {
        // console.log("Err: ", error);
        res.status(500).json({ success: false, message: '伺服器錯誤' });
    }
});

// ------------------------------------------
// TODO 3: PUT /api/bookings/:id - 修改訂房
// ------------------------------------------
// 提示：
//   - 從 req.params.id 取得訂房 ID
//   - 從 req.body 取得要修改的欄位
//   - 修改前要先確認這筆訂房屬於目前登入的使用者 (WHERE id = ? AND user_id = ?)
//   - 如果找不到或不屬於此使用者，回傳 404
//
// SQL 參考（先查詢確認）：
//   SELECT * FROM bookings WHERE id = ? AND user_id = ?
//
// SQL 參考（執行更新）：
//   UPDATE bookings
//   SET room_id = ?, guest_name = ?, check_in_date = ?, check_out_date = ?, amount = ?
//   WHERE id = ? AND user_id = ?
//
// 成功回傳： res.json({ message: '訂房已更新' })
// ------------------------------------------
router.put('/:id', authMiddleware, async (req, res) => {
    try {
        const { id } = req.params;
        const user_id = req.user.id;
        const { room_id, guest_name, check_in_date, check_out_date, amount } = req.body;

        if (!id)
            return res.status(400).json({
                success: false,
                message: '缺少訂房 ID'
            });
        if (!room_id || !guest_name || !check_in_date || !check_out_date || !amount) {
            return res.status(400).json({
                success: false,
                message: '所有欄位皆為必填，不能為空。'
            })
        }

        const [existing] = await pool.query(`
            SELECT * FROM bookings WHERE id = ? AND user_id = ?`,
            [id, user_id]
        );

        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: '未找到訂房'
            })
        }

        if (new Date(check_in_date) > new Date(check_out_date)) {
            return res.status(400).json({
                success: false,
                message: '入住日期必須早於退房日期'
            });
        }

        await pool.query(`
            UPDATE bookings
            SET room_id = ?, guest_name = ?, check_in_date = ?, check_out_date = ?, amount = ?
            WHERE id = ? AND user_id = ?
        `, [room_id, guest_name, check_in_date, check_out_date, amount, id, user_id])

        res.json({ success: true, message: '訂房已更新' });
    } catch (error) {
        // console.log("Err: ", error);
        res.status(500).json({ success: false, message: '伺服器錯誤' });
    }
});

// ------------------------------------------
// TODO 4: DELETE /api/bookings/:id - 刪除（取消）訂房
// ------------------------------------------
// 提示：
//   - 從 req.params.id 取得訂房 ID
//   - 刪除前要先確認這筆訂房屬於目前登入的使用者
//   - 你可以選擇「真刪除」(DELETE) 或「軟刪除」(UPDATE status = 'cancelled')
//   - 如果找不到或不屬於此使用者，回傳 404
//
// SQL 參考（真刪除）：
//   DELETE FROM bookings WHERE id = ? AND user_id = ?
//
// SQL 參考（軟刪除 - 也可以用這個方式）：
//   UPDATE bookings SET status = 'cancelled' WHERE id = ? AND user_id = ?
//
// 成功回傳： res.json({ message: '訂房已取消' })
// ------------------------------------------
router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        const { id } = req.params;
        const user_id = req.user.id;

        if (!id) {
            return res.status(400).json({
                success: true,
                message: '缺少訂房 ID'
            })
        }

        const [rows] = await pool.query(`
            SELECT status from bookings
            WHERE id = ? AND user_id = ?`,
            [id, user_id]
        )

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: '未找到訂房或無權限'
            });
        }

        if (rows[0].status === 'cancelled') {
            return res.status(400).json({
                success: false,
                message: '该订单之前已被取消。'
            })
        }

        const [result] = await pool.query(
            'UPDATE bookings SET status = "cancelled" WHERE id = ? AND user_id = ?',
            [id, user_id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: '未找到訂房或無權限'
            });
        }

        res.json({ success: true, message: "訂房已取消" });
    } catch (error) {
        res.status(500).json({ success: false, message: '伺服器錯誤' });
    }
});

export default router;
