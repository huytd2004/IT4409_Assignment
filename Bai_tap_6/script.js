// ========== QUẢN LÝ LOCALSTORAGE ==========

// Key cho LocalStorage
const STORAGE_KEY = "products";
const JSON_FILE_PATH = "./products.json"; // Đường dẫn file JSON

// Dữ liệu sản phẩm mẫu ban đầu
const defaultProducts = [
  {
    name: "Đắc Nhân Tâm",
    price: 89000,
    desc: "Cuốn sách kinh điển về nghệ thuật giao tiếp và ứng xử trong cuộc sống. Một tác phẩm bất hủ của Dale Carnegie giúp bạn thành công trong công việc và cuộc sống.",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400",
  },
  {
    name: "Nhà Giả Kim",
    price: 79000,
    desc: "Tác phẩm nổi tiếng của Paulo Coelho kể về hành trình tìm kiếm kho báu và ý nghĩa cuộc sống. Một câu chuyện đầy cảm hứng về sự kiên trì và theo đuổi ước mơ.",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400",
  },
  {
    name: "Sapiens - Lược Sử Loài Người",
    price: 159000,
    desc: "Cuốn sách của Yuval Noah Harari dẫn dắt người đọc qua lịch sử tiến hóa của loài người từ thời kỳ đồ đá đến thời đại hiện đại. Một tác phẩm sâu sắc và đầy tính tư duy.",
    image: "https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400",
  },
];

// ========== FETCH API - LOAD DỮ LIỆU TỪ SERVER ==========

/**
 * Hàm load dữ liệu sản phẩm từ file JSON bằng Fetch API (async/await)
 * @returns {Promise<Array>} - Mảng sản phẩm hoặc mảng rỗng nếu có lỗi
 */
async function fetchProductsFromServer() {
  try {
    console.log("🌐 Đang tải dữ liệu từ server...");

    // Hiển thị loading indicator
    showLoadingState();

    // Sử dụng Fetch API với async/await
    const response = await fetch(JSON_FILE_PATH);

    // Kiểm tra response có thành công không
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    // Parse JSON data
    const data = await response.json();

    // Kiểm tra cấu trúc dữ liệu
    if (!data.products || !Array.isArray(data.products)) {
      throw new Error("Invalid data structure");
    }

    console.log(
      `✅ Đã tải thành công ${data.products.length} sản phẩm từ server`
    );
    console.log("📊 Metadata:", data.metadata);

    // Ẩn loading indicator
    hideLoadingState();

    return data.products;
  } catch (error) {
    console.error("❌ Lỗi khi tải dữ liệu từ server:", error);

    // Ẩn loading indicator
    hideLoadingState();

    // Hiển thị thông báo lỗi cho user
    showErrorMessage(
      `Không thể tải dữ liệu từ server: ${error.message}\n\n` +
        "💡 Lưu ý: Bạn cần chạy ứng dụng trên web server (Live Server) để sử dụng Fetch API với file local."
    );

    return [];
  }
}

/**
 * Hàm load dữ liệu bằng .then() (cách cũ)
 * @returns {Promise<Array>}
 */
function fetchProductsWithThen() {
  console.log("🌐 Đang tải dữ liệu từ server (sử dụng .then())...");

  showLoadingState();

  return fetch(JSON_FILE_PATH)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      hideLoadingState();
      console.log(`✅ Đã tải thành công ${data.products.length} sản phẩm`);
      return data.products;
    })
    .catch((error) => {
      hideLoadingState();
      console.error("❌ Lỗi:", error);
      showErrorMessage(`Không thể tải dữ liệu: ${error.message}`);
      return [];
    });
}

/**
 * Hàm hiển thị loading state
 */
function showLoadingState() {
  productList.innerHTML = `
    <div class="loading">
      <div class="spinner"></div>
      <p>Đang tải dữ liệu từ server...</p>
    </div>
  `;

  // Disable nút load
  const loadBtn = document.getElementById("loadFromServerBtn");
  if (loadBtn) {
    loadBtn.disabled = true;
    loadBtn.textContent = "⏳ Đang tải...";
  }
}

/**
 * Hàm ẩn loading state
 */
function hideLoadingState() {
  // Enable lại nút load
  const loadBtn = document.getElementById("loadFromServerBtn");
  if (loadBtn) {
    loadBtn.disabled = false;
    loadBtn.textContent = "🌐 Load từ Server";
  }
}

/**
 * Hàm xử lý khi nhấn nút "Load từ Server"
 */
async function handleLoadFromServer() {
  try {
    // Load dữ liệu từ server
    const products = await fetchProductsFromServer();

    if (products.length > 0) {
      // Lưu vào LocalStorage
      saveProductsToStorage(products);

      // Hiển thị sản phẩm
      loadProductsFromStorage();

      // Thông báo thành công
      showSuccessMessage(
        `✅ Đã tải và lưu ${products.length} sản phẩm từ server vào LocalStorage!`
      );
    } else {
      console.warn("⚠️ Không có sản phẩm nào được tải");
    }
  } catch (error) {
    console.error("❌ Lỗi khi xử lý dữ liệu:", error);
  }
}

// Hàm lấy danh sách sản phẩm từ LocalStorage
function getProductsFromStorage() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      const products = JSON.parse(data);
      console.log(`📦 Đã load ${products.length} sản phẩm từ LocalStorage`);
      return products;
    } else {
      console.log("📦 Chưa có dữ liệu trong LocalStorage, sử dụng dữ liệu mẫu");
      return defaultProducts;
    }
  } catch (error) {
    console.error("❌ Lỗi khi đọc LocalStorage:", error);
    return defaultProducts;
  }
}

// Hàm lưu danh sách sản phẩm vào LocalStorage
function saveProductsToStorage(products) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    console.log(`💾 Đã lưu ${products.length} sản phẩm vào LocalStorage`);
    return true;
  } catch (error) {
    console.error("❌ Lỗi khi lưu vào LocalStorage:", error);
    return false;
  }
}

// Hàm khởi tạo LocalStorage với dữ liệu mẫu
function initializeStorage() {
  const existingData = localStorage.getItem(STORAGE_KEY);
  if (!existingData) {
    saveProductsToStorage(defaultProducts);
    console.log("✅ Đã khởi tạo LocalStorage với dữ liệu mẫu");
  }
}

// Hàm xóa tất cả sản phẩm khỏi LocalStorage
function clearAllProducts() {
  if (
    confirm(
      "⚠️ Bạn có chắc chắn muốn xóa TẤT CẢ sản phẩm?\n\nLưu ý: Hành động này không thể hoàn tác!"
    )
  ) {
    localStorage.removeItem(STORAGE_KEY);
    console.log("🗑️ Đã xóa tất cả sản phẩm khỏi LocalStorage");

    // Load lại dữ liệu mẫu
    initializeStorage();
    loadProductsFromStorage();

    showSuccessMessage("✅ Đã xóa tất cả và reset về dữ liệu mặc định!");
  }
}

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

// Hàm tạo element HTML cho một sản phẩm
function createProductElement(product) {
  const article = document.createElement("article");
  article.className = "product-item";

  // Định dạng giá tiền
  const formattedPrice = new Intl.NumberFormat("vi-VN").format(product.price);

  // Tạo nội dung HTML
  article.innerHTML = `
        <img src="${product.image}" alt="${product.name}" onerror="this.src='https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400'">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
        <p class="price">${formattedPrice} VNĐ</p>
    `;

  return article;
}

// Hàm load và hiển thị tất cả sản phẩm từ LocalStorage
function loadProductsFromStorage() {
  // Lấy dữ liệu từ LocalStorage
  const products = getProductsFromStorage();

  // Xóa danh sách hiện tại
  productList.innerHTML = "";

  // Kiểm tra nếu không có sản phẩm
  if (products.length === 0) {
    productList.innerHTML = `
            <div class="no-results">
                <p>📦 Chưa có sản phẩm nào</p>
                <p>Hãy thêm sản phẩm mới bằng nút "Thêm sản phẩm"</p>
            </div>
        `;
    return;
  }

  // Tạo và thêm từng sản phẩm vào giao diện
  products.forEach((product) => {
    const productElement = createProductElement(product);
    productList.appendChild(productElement);
  });

  console.log(`✅ Đã hiển thị ${products.length} sản phẩm`);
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

  // Tạo đối tượng sản phẩm mới
  const priceNumber = Number(price);
  const newProductData = {
    name: name,
    price: priceNumber,
    desc: desc,
    image: image,
  };

  // Lấy danh sách sản phẩm hiện tại từ LocalStorage
  const products = getProductsFromStorage();

  // Thêm sản phẩm mới vào đầu mảng
  products.unshift(newProductData);

  // Lưu lại vào LocalStorage
  saveProductsToStorage(products);

  // Tạo element HTML cho sản phẩm mới
  const newProductElement = createProductElement(newProductData);

  // Thêm vào đầu danh sách
  productList.prepend(newProductElement);

  // Đếm số sản phẩm sau khi thêm
  console.log(
    `✅ Sản phẩm "${name}" đã được thêm. Tổng số sản phẩm: ${products.length}`
  );

  // Reset form
  addProductForm.reset();

  // Đóng form sau khi thêm thành công
  closeProductForm();

  // Cuộn đến sản phẩm mới
  newProductElement.scrollIntoView({ behavior: "smooth", block: "center" });

  // Hiển thị thông báo thành công
  showSuccessMessage(`✅ Đã thêm sản phẩm "${name}" và lưu vào LocalStorage!`);

  // Hiệu ứng highlight cho sản phẩm mới
  highlightNewProduct(newProductElement);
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
  console.log("✅ Chức năng LocalStorage: Hoạt động");
  console.log("✅ Chức năng Fetch API: Hoạt động");

  // Khởi tạo LocalStorage nếu chưa có dữ liệu
  initializeStorage();

  // Load sản phẩm từ LocalStorage và hiển thị
  loadProductsFromStorage();

  // Đếm số sản phẩm sau khi load
  const productCount = document.querySelectorAll(".product-item").length;
  console.log(`📦 Số sản phẩm hiện tại: ${productCount}`);

  // Gắn sự kiện cho nút xóa tất cả
  const clearAllBtn = document.getElementById("clearAllBtn");
  if (clearAllBtn) {
    clearAllBtn.addEventListener("click", clearAllProducts);
  }

  // Gắn sự kiện cho nút Load từ Server
  const loadFromServerBtn = document.getElementById("loadFromServerBtn");
  if (loadFromServerBtn) {
    loadFromServerBtn.addEventListener("click", handleLoadFromServer);
  }

  // Hướng dẫn sử dụng
  console.log("\n📝 HƯỚNG DẪN SỬ DỤNG:");
  console.log("1. Tìm kiếm: Nhập tên sản phẩm vào ô tìm kiếm");
  console.log('2. Thêm sản phẩm: Nhấn nút "Thêm sản phẩm" và điền form');
  console.log("3. Validation: Tên ≥3 ký tự, Giá >0, Mô tả ≥10 ký tự");
  console.log("4. Dữ liệu được lưu tự động vào LocalStorage");
  console.log("5. Reload trang (F5) để kiểm tra dữ liệu được giữ lại");
  console.log('6. Nhấn "Load từ Server" để tải dữ liệu từ products.json');
  console.log(
    "\n💡 Mẹo: Mở DevTools → Application → Local Storage để xem dữ liệu"
  );
  console.log(
    "💡 Lưu ý: Cần chạy trên Live Server để Fetch API hoạt động với file local"
  );
  console.log("\n🚀 Sẵn sàng sử dụng!");
}

// Gọi hàm init khi trang load xong
window.addEventListener("DOMContentLoaded", init);
