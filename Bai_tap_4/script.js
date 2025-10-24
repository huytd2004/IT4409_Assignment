// ========== XỬ LÝ SỰ KIỆN TÌM KIẾM SẢN PHẨM ==========

// Lấy các phần tử DOM
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const productList = document.getElementById("product-list");

// Hàm tìm kiếm sản phẩm
function searchProducts() {
  // Lấy giá trị tìm kiếm và chuyển về chữ thường
  const searchTerm = searchInput.value.toLowerCase().trim();

  // Lấy tất cả các sản phẩm (lấy lại mỗi lần để bao gồm cả sản phẩm mới)
  const products = document.querySelectorAll(".product-item");

  let visibleCount = 0;

  // Duyệt qua từng sản phẩm
  products.forEach((product) => {
    // Lấy tên sản phẩm (trong thẻ h3)
    const productName = product.querySelector("h3").textContent.toLowerCase();

    // Kiểm tra xem tên sản phẩm có chứa từ khóa tìm kiếm không
    if (productName.includes(searchTerm)) {
      // Hiển thị sản phẩm
      product.style.display = "";
      visibleCount++;
    } else {
      // Ẩn sản phẩm
      product.style.display = "none";
    }
  });

  // Hiển thị thông báo nếu không tìm thấy sản phẩm nào
  showNoResultsMessage(visibleCount, searchTerm);
}

// Hàm hiển thị thông báo không tìm thấy sản phẩm
function showNoResultsMessage(count, searchTerm) {
  // Xóa thông báo cũ nếu có
  const oldMessage = document.querySelector(".no-results");
  if (oldMessage) {
    oldMessage.remove();
  }

  // Nếu không có sản phẩm nào và có từ khóa tìm kiếm
  if (count === 0 && searchTerm !== "") {
    const message = document.createElement("div");
    message.className = "no-results";
    message.innerHTML = `
            <p>😕 Không tìm thấy sản phẩm nào với từ khóa "<strong>${searchTerm}</strong>"</p>
            <p>Vui lòng thử lại với từ khóa khác.</p>
        `;
    productList.parentElement.appendChild(message);
  }
}

// Gắn sự kiện click cho nút tìm kiếm
searchBtn.addEventListener("click", searchProducts);

// Gắn sự kiện keyup cho ô input (tìm kiếm khi nhập)
searchInput.addEventListener("keyup", function (event) {
  // Nếu nhấn Enter thì tìm kiếm
  if (event.key === "Enter") {
    searchProducts();
  } else {
    // Tìm kiếm theo thời gian thực khi gõ
    searchProducts();
  }
});

// ========== XỬ LÝ HIỂN THỊ/ẨN FORM THÊM SẢN PHẨM ==========

// Lấy các phần tử DOM
const addProductBtn = document.getElementById("addProductBtn");
const addProductForm = document.getElementById("addProductForm");
const cancelBtn = document.getElementById("cancelBtn");
const errorMsg = document.getElementById("errorMsg");

// Hàm toggle (bật/tắt) hiển thị form
function toggleProductForm() {
  // Sử dụng classList.toggle để thêm/xóa class 'hidden'
  addProductForm.classList.toggle("hidden");

  // Thay đổi text của nút
  if (addProductForm.classList.contains("hidden")) {
    addProductBtn.textContent = "➕ Thêm sản phẩm";
  } else {
    addProductBtn.textContent = "❌ Đóng form";
    // Xóa thông báo lỗi khi mở form
    clearErrorMessage();
    // Cuộn đến form
    addProductForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

// Hàm đóng form
function closeProductForm() {
  addProductForm.classList.add("hidden");
  addProductBtn.textContent = "➕ Thêm sản phẩm";
  addProductForm.reset();
  clearErrorMessage();
}

// Gắn sự kiện click cho nút thêm sản phẩm
addProductBtn.addEventListener("click", toggleProductForm);

// Gắn sự kiện click cho nút Hủy
cancelBtn.addEventListener("click", closeProductForm);

// ========== VALIDATION VÀ THÊM SẢN PHẨM MỚI ==========

// Hàm hiển thị thông báo lỗi
function showErrorMessage(message) {
  errorMsg.textContent = message;
  errorMsg.classList.add("show");
  errorMsg.style.display = "block";
}

// Hàm xóa thông báo lỗi
function clearErrorMessage() {
  errorMsg.textContent = "";
  errorMsg.classList.remove("show");
  errorMsg.style.display = "none";
}

// Hàm validate dữ liệu form
function validateProductForm(name, price, desc) {
  // Kiểm tra tên sản phẩm
  if (!name || name.trim() === "") {
    showErrorMessage("❌ Vui lòng nhập tên sản phẩm!");
    return false;
  }

  // Kiểm tra tên sản phẩm không quá ngắn
  if (name.trim().length < 3) {
    showErrorMessage("❌ Tên sản phẩm phải có ít nhất 3 ký tự!");
    return false;
  }

  // Kiểm tra giá
  if (!price || price.trim() === "") {
    showErrorMessage("❌ Vui lòng nhập giá sản phẩm!");
    return false;
  }

  // Chuyển đổi giá sang số
  const priceNumber = Number(price);

  // Kiểm tra giá có phải là số hợp lệ
  if (isNaN(priceNumber)) {
    showErrorMessage("❌ Giá phải là một số hợp lệ!");
    return false;
  }

  // Kiểm tra giá phải lớn hơn 0
  if (priceNumber <= 0) {
    showErrorMessage("❌ Giá sản phẩm phải lớn hơn 0!");
    return false;
  }

  // Kiểm tra mô tả
  if (!desc || desc.trim() === "") {
    showErrorMessage("❌ Vui lòng nhập mô tả sản phẩm!");
    return false;
  }

  // Kiểm tra mô tả không quá ngắn
  if (desc.trim().length < 10) {
    showErrorMessage("❌ Mô tả sản phẩm phải có ít nhất 10 ký tự!");
    return false;
  }

  // Tất cả validation đều pass
  return true;
}

// Hàm thêm sản phẩm mới vào danh sách
function addNewProduct(event) {
  // Ngăn chặn hành vi mặc định của form (reload trang)
  event.preventDefault();

  // Lấy giá trị từ các trường input
  const name = document.getElementById("newName").value.trim();
  const price = document.getElementById("newPrice").value.trim();
  const desc = document.getElementById("newDesc").value.trim();
  const image =
    document.getElementById("newImage").value.trim() ||
    "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400";

  // Validate dữ liệu
  if (!validateProductForm(name, price, desc)) {
    return; // Dừng lại nếu validation thất bại
  }

  // Xóa thông báo lỗi nếu validation thành công
  clearErrorMessage();

  // Tạo phần tử article mới cho sản phẩm
  const newProduct = document.createElement("article");
  newProduct.className = "product-item";

  // Định dạng giá tiền
  const priceNumber = Number(price);
  const formattedPrice = new Intl.NumberFormat("vi-VN").format(priceNumber);

  // Tạo nội dung HTML cho sản phẩm mới (sử dụng template string)
  newProduct.innerHTML = `
        <img src="${image}" alt="${name}" onerror="this.src='https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400'">
        <h3 class="product-name">${name}</h3>
        <p class="product-desc">${desc}</p>
        <p class="price">${formattedPrice} VNĐ</p>
    `;

  // Thêm sản phẩm vào đầu danh sách (prepend)
  productList.prepend(newProduct);

  // Đếm số sản phẩm sau khi thêm
  const productCount = document.querySelectorAll(".product-item").length;
  console.log(
    `✅ Sản phẩm "${name}" đã được thêm. Tổng số sản phẩm: ${productCount}`
  );

  // Reset form
  addProductForm.reset();

  // Đóng form sau khi thêm thành công
  closeProductForm();

  // Cuộn đến sản phẩm mới
  newProduct.scrollIntoView({ behavior: "smooth", block: "center" });

  // Hiển thị thông báo thành công
  showSuccessMessage(`✅ Đã thêm sản phẩm "${name}" thành công!`);

  // Hiệu ứng highlight cho sản phẩm mới
  highlightNewProduct(newProduct);
}

// Hàm hiệu ứng highlight cho sản phẩm mới thêm
function highlightNewProduct(productElement) {
  // Thêm class highlight
  productElement.style.animation = "highlight 2s ease-in-out";

  // Tạo keyframe animation nếu chưa có
  if (!document.querySelector("#highlightAnimation")) {
    const style = document.createElement("style");
    style.id = "highlightAnimation";
    style.textContent = `
            @keyframes highlight {
                0%, 100% {
                    background-color: white;
                }
                50% {
                    background-color: #fff3cd;
                    box-shadow: 0 0 20px rgba(255, 193, 7, 0.5);
                }
            }
        `;
    document.head.appendChild(style);
  }

  // Xóa animation sau khi hoàn thành
  setTimeout(() => {
    productElement.style.animation = "";
  }, 2000);
}

// Hàm hiển thị thông báo thành công
function showSuccessMessage(message) {
  // Tạo phần tử thông báo
  const notification = document.createElement("div");
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        font-weight: 600;
    `;
  notification.textContent = message;

  // Thêm animation CSS nếu chưa có
  if (!document.querySelector("#notificationAnimation")) {
    const style = document.createElement("style");
    style.id = "notificationAnimation";
    style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
    document.head.appendChild(style);
  }

  // Thêm vào body
  document.body.appendChild(notification);

  // Tự động xóa sau 3 giây
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease-out";
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

// Gắn sự kiện submit cho form thêm sản phẩm
addProductForm.addEventListener("submit", addNewProduct);

// ========== KHỞI TẠO TRANG ==========

// Hàm khởi tạo khi trang load xong
function init() {
  console.log("🚀 Trang web đã sẵn sàng!");
  console.log("✅ Chức năng tìm kiếm: Hoạt động");
  console.log("✅ Chức năng thêm sản phẩm: Hoạt động");
  console.log("✅ Chức năng validation: Hoạt động");

  // Đếm số sản phẩm ban đầu
  const initialProductCount = document.querySelectorAll(".product-item").length;
  console.log(`📦 Số sản phẩm ban đầu: ${initialProductCount}`);

  // Hướng dẫn sử dụng
  console.log("\n📝 HƯỚNG DẪN SỬ DỤNG:");
  console.log("1. Tìm kiếm: Nhập tên sản phẩm vào ô tìm kiếm");
  console.log('2. Thêm sản phẩm: Nhấn nút "Thêm sản phẩm" và điền form');
  console.log("3. Validation: Tên ≥3 ký tự, Giá >0, Mô tả ≥10 ký tự");
}

// Gọi hàm init khi trang load xong
window.addEventListener("DOMContentLoaded", init);
