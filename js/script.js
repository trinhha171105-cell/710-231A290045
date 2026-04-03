// ==================== BÀI 1: DANH SÁCH SẢN PHẨM ====================
const products = [
  { id: 1, name: "Laptop Dell", price: "15.000.000 VNĐ", category: "Máy tính" },
  { id: 2, name: "Điện thoại Samsung", price: "8.500.000 VNĐ", category: "Điện tử" },
  { id: 3, name: "Tai nghe Bluetooth", price: "750.000 VNĐ", category: "Phụ kiện" },
  { id: 4, name: "Chuột không dây", price: "350.000 VNĐ", category: "Phụ kiện" },
  { id: 5, name: "Bàn phím cơ", price: "1.200.000 VNĐ", category: "Phụ kiện" },
  { id: 6, name: "Máy tính bảng iPad", price: "12.000.000 VNĐ", category: "Điện tử" }
];

function renderProducts(productArray) {
  const productList = document.getElementById("productList");
  if (!productList) return;

  productList.innerHTML = "";

  productArray.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <h3>${product.name}</h3>
      <p><strong>Mã SP:</strong> ${product.id}</p>
      <p><strong>Loại:</strong> ${product.category}</p>
      <p class="price">${product.price}</p>
    `;

    productList.appendChild(card);
  });
}

function searchProduct() {
  const searchInput = document.getElementById("searchInput");
  const message = document.getElementById("message");
  const productList = document.getElementById("productList");

  if (!searchInput || !message || !productList) return;

  const keyword = searchInput.value.trim().toLowerCase();

  if (keyword === "") {
    message.textContent = "";
    renderProducts(products);
    return;
  }

  const result = products.filter(product =>
    product.name.toLowerCase().includes(keyword)
  );

  if (result.length > 0) {
    message.textContent = "";
    renderProducts(result);
  } else {
    productList.innerHTML = "";
    message.textContent = "Không tìm thấy sản phẩm phù hợp.";
  }
}

function resetProducts() {
  const searchInput = document.getElementById("searchInput");
  const message = document.getElementById("message");

  if (searchInput) searchInput.value = "";
  if (message) message.textContent = "";
  renderProducts(products);
}

if (document.getElementById("productList")) {
  renderProducts(products);
}

// ==================== BÀI 2: FORM ĐĂNG KÝ ====================
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const terms = document.getElementById("terms").checked;
    const formMessage = document.getElementById("formMessage");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (name === "") {
      formMessage.textContent = "Vui lòng nhập họ tên.";
      formMessage.style.color = "red";
      return;
    }

    if (!emailRegex.test(email)) {
      formMessage.textContent = "Email không hợp lệ.";
      formMessage.style.color = "red";
      return;
    }

    if (!passwordRegex.test(password)) {
      formMessage.textContent = "Mật khẩu phải ít nhất 8 ký tự, có chữ hoa, chữ thường và số.";
      formMessage.style.color = "red";
      return;
    }

    if (!terms) {
      formMessage.textContent = "Bạn phải đồng ý điều khoản.";
      formMessage.style.color = "red";
      return;
    }

    const user = {
      name: name,
      email: email
    };

    localStorage.setItem("user", JSON.stringify(user));

    formMessage.textContent = "Đăng ký thành công! Dữ liệu đã được lưu vào LocalStorage.";
    formMessage.style.color = "green";

    registerForm.reset();
  });
}

// ==================== BÀI 3: COUNTDOWN TIMER ====================
let timeLeft = 600;
let timer = null;

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function updateTimerDisplay() {
  const timerDisplay = document.getElementById("timerDisplay");
  if (!timerDisplay) return;

  timerDisplay.textContent = formatTime(timeLeft);

  if (timeLeft <= 60) {
    timerDisplay.classList.add("warning");
  } else {
    timerDisplay.classList.remove("warning");
  }
}

function startTimer() {
  const timerDisplay = document.getElementById("timerDisplay");
  if (!timerDisplay) return;

  if (timer !== null) return;

  timer = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();

    if (timeLeft <= 0) {
      clearInterval(timer);
      timer = null;
      alert("Hết thời gian!");
    }
  }, 1000);
}

function resetTimer() {
  if (timer !== null) {
    clearInterval(timer);
    timer = null;
  }

  timeLeft = 600;
  updateTimerDisplay();
}

if (document.getElementById("timerDisplay")) {
  updateTimerDisplay();
}

//baitap19

const cardGrid = document.getElementById("cardGrid");
const moveCountEl = document.getElementById("moveCount");
const messageEl = document.getElementById("message");
const resetBtn = document.getElementById("resetBtn");

const cardValues = ["🍎", "🍌", "🍇", "🍒"];
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moveCount = 0;
let lockBoard = false;

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function createCards() {
  const duplicated = [...cardValues, ...cardValues];
  cards = shuffle(duplicated);

  cardGrid.innerHTML = "";
  flippedCards = [];
  matchedPairs = 0;
  moveCount = 0;
  lockBoard = false;
  moveCountEl.textContent = moveCount;
  messageEl.textContent = "";

  cards.forEach((value, index) => {
    const card = document.createElement("article");
    card.classList.add("game-card");
    card.dataset.value = value;
    card.dataset.index = index;

    card.innerHTML = `
      <div class="card-inner">
        <div class="card-face card-front">?</div>
        <div class="card-face card-back">${value}</div>
      </div>
    `;

    card.addEventListener("click", flipCard);
    cardGrid.appendChild(card);
  });
}

function flipCard() {
  if (lockBoard) return;
  if (this.classList.contains("flipped")) return;
  if (this.classList.contains("matched")) return;

  this.classList.add("flipped");
  flippedCards.push(this);

  if (flippedCards.length === 2) {
    moveCount++;
    moveCountEl.textContent = moveCount;
    checkMatch();
  }
}

function checkMatch() {
  const [card1, card2] = flippedCards;
  const isMatch = card1.dataset.value === card2.dataset.value;

  if (isMatch) {
    card1.classList.add("matched");
    card2.classList.add("matched");
    flippedCards = [];
    matchedPairs++;

    if (matchedPairs === cardValues.length) {
      messageEl.textContent = `🎉 Bạn đã thắng sau ${moveCount} moves!`;
    }
  } else {
    lockBoard = true;

    setTimeout(() => {
      card1.classList.remove("flipped");
      card2.classList.remove("flipped");
      flippedCards = [];
      lockBoard = false;
    }, 1000);
  }
}

resetBtn.addEventListener("click", createCards);

createCards();
