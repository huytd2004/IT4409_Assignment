# Bài tập 6: Fetch API - Load dữ liệu từ Server

## 🎯 Mục tiêu

Bổ sung chức năng sử dụng **Fetch API** với **async/await** để tải dữ liệu sản phẩm từ file JSON (giả lập server).

## 📁 Cấu trúc File

```
Bai_tap_6/
├── index.html          # Giao diện chính
├── style.css           # Styling
├── script.js           # Logic JavaScript với Fetch API
├── products.json       # Dữ liệu sản phẩm (giả lập API)
└── README.md          # Hướng dẫn này
```

## 🚀 Cách chạy ứng dụng

### ⚠️ LƯU Ý QUAN TRỌNG:

File HTML **KHÔNG THỂ** sử dụng Fetch API với file local khi mở trực tiếp (vì CORS policy).

### ✅ Giải pháp: Sử dụng Live Server

#### Cách 1: VS Code Live Server Extension

1. Cài đặt extension "Live Server" trong VS Code
2. Click chuột phải vào `index.html`
3. Chọn "Open with Live Server"
4. Trang sẽ mở tại `http://127.0.0.1:5500`

#### Cách 2: Python HTTP Server

```bash
# Mở terminal trong thư mục Bai_tap_6
python -m http.server 8000
# Hoặc với Python 2
python -m SimpleHTTPServer 8000
# Mở trình duyệt: http://localhost:8000
```

#### Cách 3: Node.js http-server

```bash
# Cài đặt (chỉ 1 lần)
npm install -g http-server

# Chạy server
http-server -p 8080

# Mở trình duyệt: http://localhost:8080
```

## 📦 Cấu trúc dữ liệu JSON

File `products.json`:

```json
{
  "products": [
    {
      "id": 1,
      "name": "Tên sản phẩm",
      "price": 89000,
      "desc": "Mô tả",
      "image": "URL",
      "category": "Danh mục",
      "author": "Tác giả"
    }
  ],
  "metadata": {
    "version": "1.0",
    "lastUpdate": "2025-10-24",
    "totalProducts": 6
  }
}
```

## 🔧 Các chức năng Fetch API

### 1. **Async/Await (Modern)**

```javascript
async function fetchProductsFromServer() {
  try {
    const response = await fetch("./products.json");
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    return data.products;
  } catch (error) {
    console.error("Lỗi:", error);
    return [];
  }
}
```

### 2. **Promise .then() (Classic)**

```javascript
function fetchProductsWithThen() {
  return fetch("./products.json")
    .then((response) => response.json())
    .then((data) => data.products)
    .catch((error) => {
      console.error("Lỗi:", error);
      return [];
    });
}
```

## 🎮 Hướng dẫn sử dụng

### Các bước thực hiện:

1. **Chạy Live Server** (bắt buộc)
2. Mở ứng dụng trong trình duyệt
3. Nhấn nút **"🌐 Load từ Server"**
4. Quan sát:
   - Loading spinner xuất hiện
   - Console log quá trình tải
   - Dữ liệu được load và hiển thị
   - Lưu vào LocalStorage

### Các tính năng:

- ✅ **Loading State**: Hiển thị spinner khi đang tải
- ✅ **Error Handling**: Xử lý lỗi nếu không tải được
- ✅ **Auto Save**: Tự động lưu vào LocalStorage
- ✅ **Console Log**: Log chi tiết quá trình
- ✅ **Metadata**: Hiển thị thông tin version, update time

## 📊 Console Output mẫu

```
🚀 Trang web đã sẵn sàng!
✅ Chức năng Fetch API: Hoạt động
🌐 Đang tải dữ liệu từ server...
✅ Đã tải thành công 6 sản phẩm từ server
📊 Metadata: {version: "1.0", lastUpdate: "2025-10-24", totalProducts: 6}
💾 Đã lưu 6 sản phẩm vào LocalStorage
✅ Đã hiển thị 6 sản phẩm
```

## ⚠️ Xử lý lỗi CORS

Nếu gặp lỗi:

```
Access to fetch at 'file:///.../products.json' from origin 'null'
has been blocked by CORS policy
```

**Nguyên nhân**: Trình duyệt chặn Fetch API với file:// protocol

**Giải pháp**: Chạy qua web server (xem mục "Cách chạy ứng dụng")

## 🔍 Kiểm tra trong DevTools

### 1. Network Tab

- Mở DevTools (F12)
- Chọn tab "Network"
- Nhấn "Load từ Server"
- Xem request đến `products.json`
- Kiểm tra Status: 200 OK
- Xem Preview của JSON response

### 2. Console Tab

- Xem logs chi tiết
- Kiểm tra errors (nếu có)

### 3. Application Tab

- Local Storage → http://127.0.0.1:5500
- Xem key "products"
- Kiểm tra dữ liệu JSON

## 💡 Tips & Tricks

1. **Test với file JSON khác nhau**

   - Tạo `products-test.json`
   - Thay đổi `JSON_FILE_PATH`

2. **Thử nghiệm error handling**

   - Đổi tên file JSON → Xem error message
   - Sửa JSON syntax lỗi → Xem parse error

3. **Performance**
   - Dữ liệu chỉ load 1 lần
   - Lưu vào LocalStorage
   - Các lần sau dùng LocalStorage (nhanh hơn)

## 🎓 Kiến thức bổ sung

### Async/Await vs Promise

- `async/await`: Code dễ đọc hơn, giống synchronous
- `Promise.then()`: Cách cũ, vẫn hợp lệ

### Fetch API Features

- `fetch()`: Trả về Promise
- `response.ok`: Kiểm tra status 200-299
- `response.json()`: Parse JSON từ response
- `response.status`: HTTP status code

### Error Handling

- `try/catch` với async/await
- `.catch()` với Promise
- Hiển thị message thân thiện cho user

## 📝 Bài tập mở rộng

1. **Pagination**: Load sản phẩm theo trang
2. **Category Filter**: Lọc theo danh mục từ JSON
3. **Search trong JSON**: Tìm kiếm từ dữ liệu server
4. **Update Product**: PUT request để cập nhật
5. **Delete Product**: DELETE request

## 🐛 Troubleshooting

### Lỗi: "Failed to fetch"

- Kiểm tra đường dẫn file JSON
- Đảm bảo chạy trên web server
- Kiểm tra Console cho details

### Lỗi: "JSON Parse error"

- Kiểm tra syntax JSON (dùng jsonlint.com)
- Đảm bảo encoding UTF-8

### Không load được dữ liệu

- Mở Network tab kiểm tra request
- Xem Response preview
- Kiểm tra Console errors

## 📚 Tài liệu tham khảo

- [MDN - Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [MDN - async/await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)
- [MDN - CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

---

**Created by**: Tran Doan Huy  
**Date**: October 24, 2025  
**Version**: 1.0
