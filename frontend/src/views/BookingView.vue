<template>
  <div class="booking-page">
    <h1>訂房管理</h1>
    <button class="btn d-flex mb-1 ms-auto" @click="openAddForm">+ 新增訂房</button>

    <!-- ============================================ -->
    <!-- ★★★ 以下是你需要完成的部分 ★★★              -->
    <!--                                              -->
    <!-- 請完成一個訂房管理頁面，包含以下功能：         -->
    <!--   1. 顯示所有訂房記錄（列表/表格）             -->
    <!--   2. 新增訂房（表單）                          -->
    <!--   3. 編輯訂房（表單）                          -->
    <!--   4. 刪除/取消訂房                             -->
    <!--                                              -->
    <!-- 可用的 API：                                  -->
    <!--   GET    /api/bookings      - 取得訂房列表     -->
    <!--   POST   /api/bookings      - 新增訂房        -->
    <!--   PUT    /api/bookings/:id  - 修改訂房        -->
    <!--   DELETE /api/bookings/:id  - 刪除訂房        -->
    <!--   GET    /api/rooms         - 取得可用房間列表 -->
    <!--                                              -->
    <!-- api 物件已經幫你設定好了（含 JWT Token）       -->
    <!-- 引入方式: import api from '../api'            -->
    <!-- 使用方式: const { data } = await api.get(...) -->
    <!-- ============================================ -->

    <!-- ========================================== -->
    <!-- TODO 1: 新增/編輯訂房表單                    -->
    <!-- ========================================== -->
    <!-- 提示：                                      -->
    <!--   - 用一個 v-if 控制表單的顯示/隱藏          -->
    <!--   - 表單欄位: 房間(下拉選單), 旅客姓名,      -->
    <!--     入住日期, 退房日期, 金額                  -->
    <!--   - 房間下拉選單的資料從 GET /api/rooms 取得  -->
    <!--   - 新增和編輯可共用同一個表單                -->
    <!--     (用一個變數判斷目前是新增還是編輯模式)    -->
    <!--                                             -->
    <!-- 範例：                                       -->
      <div v-if="showForm" class="card form-section">      
        <h2>{{ isEdit ? '編輯訂房' : '新增訂房' }}</h2>     
        <form @submit.prevent="handleSubmit">           
          <div class="form-group">                         
            <label>選擇房間</label>                         
            <select v-model="form.room_id" required>
              <option v-for="room in rooms" :key="room.id" :value="room.id">
                {{ room.room_number }}
              </option>
            </select>                                      
          </div>                                           
          <div class="form-group">
            <label>旅客姓名</label>
            <input type="text" v-model="form.guest_name" required />
            </div>

            <div class="form-group">
            <label>入住日期</label>
            <input type="date" v-model="form.check_in_date" required />
            </div>

            <div class="form-group">
            <label>退房日期</label>
            <input type="date" v-model="form.check_out_date" required />
            </div>

            <div class="form-group">
            <label>金額</label>
            <input type="number" v-model="form.amount" min="0" step="0.01" required />
            </div>

            <div class="actions">
            <button type="submit" class="btn">送出</button>
            <button type="button" class="btn" @click="cancelForm">取消</button>
          </div>                                               
        </form>                                            
      </div>                                               
    <!-- ========================================== -->
    <!-- <div class="card form-section">
      <p style="color: #999; text-align: center;">
        請在這裡實作新增/編輯訂房表單 (TODO 1)
      </p>
    </div> -->

    <!-- ========================================== -->
    <!-- TODO 2: 訂房記錄列表                        -->
    <!-- ========================================== -->
    <!-- 提示：                                      -->
    <!--   - 頁面載入時呼叫 GET /api/bookings 取得資料 -->
    <!--   - 用 <table> 或卡片呈現訂房記錄            -->
    <!--   - 每筆記錄顯示: 房號, 房型, 旅客姓名,      -->
    <!--     入住日期, 退房日期, 金額, 狀態            -->
    <!--   - 每筆記錄有「編輯」和「刪除」按鈕         -->
    <!--                                             -->
    <!-- 範例：                                       -->
      <table>                                  
        <thead>                                 
          <tr>
            <th>房號</th>
            <th>房型</th>
            <th>旅客姓名</th>
            <th>入住日期</th>
            <th>退房日期</th>
            <th>金額</th>
            <th>狀態</th>
            <th>操作</th>
          </tr>                              
        </thead>                                
        <tbody>                                 
          <tr v-for="booking in bookings" :key="booking.id">                
            <td>{{ booking.room_number }}</td>
            <td>{{ booking.room_type }}</td>
            <td>{{ booking.guest_name }}</td>
            <td>{{ formatDate(booking.check_in_date) }}</td>
            <td>{{ formatDate(booking.check_out_date) }}</td>
            <td>{{ booking.amount }}</td>
            <td>
              <span :class="booking.status === 'confirmed' ? 'status-confirmed' : 'status-cancelled'">
                {{ booking.status === 'confirmed' ? '已確認' : '已取消' }}
              </span>
            </td>
            <td class="actions">
              <button class="btn" @click="editBooking(booking)" :disabled="booking.status === 'cancelled'">編輯</button>
              <button class="btn" @click="deleteBooking(booking.id)" :disabled="booking.status === 'cancelled'">刪除</button>
            </td>     
        </tr>                                 
        <tr v-if="bookings.length === 0">
            <td colspan="8" style="text-align: center; color: #999;">目前沒有訂房記錄</td>
        </tr>                          
        </tbody>                                    
      </table>                                  
    <!-- ========================================== -->
    <!-- <div class="card" style="margin-top: 20px;">
      <p style="color: #999; text-align: center;">
        請在這裡實作訂房記錄列表 (TODO 2)
      </p>
    </div> -->
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import api from '../api';

// ==========================================
// ★★★ 以下是你需要完成的 JavaScript 部分 ★★★
// ==========================================

// ------------------------------------------
// TODO 3: 宣告需要的響應式變數
// ------------------------------------------
// 提示：你可能需要以下變數
//
const bookings = ref([]);       // 訂房記錄列表
const rooms = ref([]);          // 可用房間列表
const showForm = ref(false);    // 是否顯示表單
const isEdit = ref(false);      // 是否為編輯模式
const editingId = ref(null);    // 正在編輯的訂房 ID
const form = reactive({         // 表單資料
  room_id: '',
  guest_name: '',
  check_in_date: '',
  check_out_date: '',
  amount: '',
});


// ------------------------------------------
// TODO 4: 頁面載入時取得資料
// ------------------------------------------
// 提示：
  onMounted(async () => {
    await fetchBookings();
    await fetchRooms();
  });


// ------------------------------------------
// TODO 5: 取得訂房列表
// ------------------------------------------
// 提示：
  async function fetchBookings() {
    try {
      const { data } = await api.get('/bookings');
      bookings.value = data.rows;
    } catch (err) {
      alert('取得訂房列表失敗');
    }
  }


// ------------------------------------------
// TODO 6: 取得可用房間列表
// ------------------------------------------
// 提示：
  async function fetchRooms() {
    try {
      const { data } = await api.get('/rooms');
      rooms.value = data.rooms;
    } catch (err) {
      alert('取得房間列表失敗');
    }
  }


// ------------------------------------------
// TODO 7: 送出表單 (新增或修改)
// ------------------------------------------
// 提示：
  async function handleSubmit() {
    try {
      if (isEdit.value) {
        await api.put(`/bookings/${editingId.value}`, { ...form });
      } else {
        await api.post('/bookings', { ...form });
      }
      showForm.value = false;
      await fetchBookings();  // 重新載入列表
    } catch (err) {
      alert('操作失敗: ' + (err.response?.data?.message || '未知錯誤'));
    }
  }


// ------------------------------------------
// TODO 8: 編輯訂房 - 將資料填入表單
// ------------------------------------------
// 提示：
  function editBooking(booking) {
    isEdit.value = true;
    editingId.value = booking.id;
    form.room_id = booking.room_id;
    form.guest_name = booking.guest_name;
    form.check_in_date = booking.check_in_date.slice(0,10);
    form.check_out_date = booking.check_out_date.slice(0,10);
    form.amount = booking.amount;
    showForm.value = true;
  }


// ------------------------------------------
// TODO 9: 刪除（取消）訂房
// ------------------------------------------
// 提示：
  async function deleteBooking(id) {
    if (!confirm('確定要取消此訂房嗎？')) return;
    try {
      await api.delete(`/bookings/${id}`);
      await fetchBookings();  // 重新載入列表
    } catch (err) {
      alert(err.response?.data.message);
    }
  }

// Cancel Form
  function cancelForm() {
    showForm.value = false;
    isEdit.value = false;
    editingId.value = null;
  }

  // Open Add Form
  function openAddForm() {
    isEdit.value = false;
    editingId.value = null;
    resetForm();
    showForm.value = true;
  }

  // Reset Form
  function resetForm() {
    form.room_id = '';
    form.guest_name = '';
    form.check_in_date = '';
    form.check_out_date = '';
    form.amount = '';
  }

  // Format Date
  function formatDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    return `${mm}/${dd}/${yyyy}`;
  }
</script>

<style scoped>
.booking-page h1 {
  color: #2c3e50;
  margin-bottom: 20px;
}

.booking-page .d-flex {
    display: flex;
}

.booking-page .mb-1 {
    margin-bottom: 1rem;
}

.booking-page .ms-auto {
    margin-left: auto;
}

.booking-page .btn:disabled {
    cursor: not-allowed;
}

.form-section {
  margin-bottom: 20px;
}

/* 表格樣式（你可以直接使用） */
table {
  width: 100%;
  border-collapse: collapse;
}

table th,
table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #eee;
}

table th {
  background-color: #f8f9fa;
  font-weight: bold;
  color: #555;
}

table tr:hover {
  background-color: #f5f5f5;
}

/* 狀態標籤樣式 */
.status-confirmed {
  color: #27ae60;
  font-weight: bold;
}

.status-cancelled {
  color: #e74c3c;
  font-weight: bold;
}

/* 操作按鈕區 */
.actions {
  display: flex;
  gap: 8px;
}

.actions .btn {
  padding: 6px 12px;
  font-size: 13px;
}
</style>
