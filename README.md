# 飯店訂房管理系統 - 技術測驗

## 題目說明

這是一個簡易的飯店訂房管理系統，已經幫你完成了 **使用者登入/註冊** 功能。

你的任務是完成 **訂房管理頁面的 CRUD 功能**（前端 + 後端）。

---

## 需要完成的項目

### 後端（1 個檔案）

📁 `backend/routes/bookings.js`

完成以下 4 支 API：

| 方法 | 路徑 | 說明 |
|------|------|------|
| GET | `/api/bookings` | 取得目前使用者的所有訂房記錄 |
| POST | `/api/bookings` | 新增一筆訂房 |
| PUT | `/api/bookings/:id` | 修改一筆訂房 |
| DELETE | `/api/bookings/:id` | 刪除（取消）一筆訂房 |

### 前端（1 個檔案）

📁 `frontend/src/views/BookingView.vue`

完成訂房管理頁面，包含：

1. **訂房記錄列表** - 表格顯示所有訂房（房號、房型、旅客姓名、日期、金額、狀態）
2. **新增訂房表單** - 選擇房間、填寫旅客姓名、入住/退房日期、金額
3. **編輯功能** - 點擊「編輯」將資料帶入表單修改
4. **刪除功能** - 點擊「刪除」取消訂房

> 每個檔案裡都有詳細的 TODO 註解和 SQL/程式碼提示，請跟著提示一步步完成。

---

## 環境需求

- Node.js 18+
- MySQL 8.0+
- npm 或 yarn

---

## 啟動步驟

### 1. 初始化資料庫

用 MySQL 工具（MySQL Workbench、命令列等）執行以下 SQL 檔案：

```
database/init.sql
```

這會建立 `hotel_booking` 資料庫、3 張表，以及預設的房間資料。

### 2. 設定後端環境變數

編輯 `backend/.env`，修改資料庫連線資訊：

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=你的MySQL密碼
DB_NAME=hotel_booking
```

### 3. 啟動後端

```bash
cd backend
npm install
npm run dev
```

後端會在 `http://localhost:3000` 啟動。

### 4. 啟動前端

開一個新的終端機：

```bash
cd frontend
npm install
npm run dev
```

前端會在 `http://localhost:5173` 啟動。

---

## 專案結構

```
hotel-booking-test/
├── frontend/                   # 前端 (Vue 3 + Vite)
│   ├── src/
│   │   ├── api/
│   │   │   └── index.js        # Axios 設定（已完成）
│   │   ├── components/
│   │   │   └── NavBar.vue      # 導覽列（已完成）
│   │   ├── router/
│   │   │   └── index.js        # 路由設定（已完成）
│   │   ├── views/
│   │   │   ├── LoginView.vue   # 登入頁（已完成）
│   │   │   ├── RegisterView.vue# 註冊頁（已完成）
│   │   │   └── BookingView.vue # ★ 訂房頁（請完成）
│   │   ├── App.vue             # 主元件（已完成）
│   │   └── main.js             # 進入點（已完成）
│   └── ...
│
├── backend/                    # 後端 (Express + MySQL)
│   ├── middleware/
│   │   └── auth.js             # JWT 驗證中介層（已完成）
│   ├── routes/
│   │   ├── auth.js             # 登入/註冊 API（已完成）
│   │   ├── rooms.js            # 房間列表 API（已完成）
│   │   └── bookings.js         # ★ 訂房 CRUD API（請完成）
│   ├── db.js                   # 資料庫連線（已完成）
│   ├── server.js               # 伺服器主程式（已完成）
│   └── .env                    # 環境設定
│
└── database/
    └── init.sql                # 資料庫初始化腳本
```

---

## 資料庫結構

### users（使用者）
| 欄位 | 類型 | 說明 |
|------|------|------|
| id | INT | 主鍵 |
| username | VARCHAR(50) | 帳號 |
| password_hash | VARCHAR(255) | 密碼雜湊 |
| name | VARCHAR(100) | 姓名 |
| created_at | TIMESTAMP | 建立時間 |

### rooms（房間）
| 欄位 | 類型 | 說明 |
|------|------|------|
| id | INT | 主鍵 |
| room_number | VARCHAR(10) | 房號 |
| room_type | VARCHAR(50) | 房型 (single/double/deluxe/suite) |
| price | DECIMAL(10,2) | 每晚價格 |
| status | ENUM | available / maintenance |

### bookings（訂房記錄）
| 欄位 | 類型 | 說明 |
|------|------|------|
| id | INT | 主鍵 |
| user_id | INT | 訂房者 (FK -> users.id) |
| room_id | INT | 房間 (FK -> rooms.id) |
| guest_name | VARCHAR(100) | 旅客姓名 |
| check_in_date | DATE | 入住日期 |
| check_out_date | DATE | 退房日期 |
| amount | DECIMAL(10,2) | 訂房總金額 |
| status | ENUM | confirmed / cancelled |
| created_at | TIMESTAMP | 建立時間 |
| updated_at | TIMESTAMP | 更新時間 |

---

## 已完成的功能

- 使用者註冊 (`POST /api/auth/register`)
- 使用者登入 (`POST /api/auth/login`)
- JWT Token 驗證
- 前端登入/註冊頁面
- 前端路由守衛（未登入自動跳轉）
- Axios 攔截器（自動帶 Token、Token 過期處理）
- 取得可用房間列表 (`GET /api/rooms`)

---

## 提示

1. 先看懂已完成的程式碼（特別是 `auth.js` 的寫法），模仿它的風格來寫 `bookings.js`
2. 後端和前端可以分開做，建議先完成後端 API，再做前端頁面
3. 可以用 Postman 或瀏覽器的開發者工具來測試 API
4. 遇到問題先看 Console 的錯誤訊息

祝你順利完成！
