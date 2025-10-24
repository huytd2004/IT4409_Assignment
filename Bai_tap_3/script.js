// ========== XỬ LÝ SỰ KIỆN TÌM KIẾM SẢN PHẨM ==========

// Lấy các phần tử DOM
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const productList = document.getElementById("product-list");

// Hàm tìm kiếm sản phẩm
function searchProducts() {
  // Lấy giá trị tìm kiếm và chuyển về chữ thường
  const searchTerm = searchInput.value.toLowerCase().trim();

  // Lấy tất cả các sản phẩm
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

// Hàm toggle (bật/tắt) hiển thị form
function toggleProductForm() {
  // Sử dụng classList.toggle để thêm/xóa class 'hidden'
  addProductForm.classList.toggle("hidden");

  // Thay đổi text của nút
  if (addProductForm.classList.contains("hidden")) {
    addProductBtn.textContent = "➕ Thêm sản phẩm";
  } else {
    addProductBtn.textContent = "❌ Đóng form";
    // Cuộn đến form
    addProductForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

// Gắn sự kiện click cho nút thêm sản phẩm
addProductBtn.addEventListener("click", toggleProductForm);
