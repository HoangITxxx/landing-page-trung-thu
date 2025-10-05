import "./style.css";
import { gsap } from "gsap";
import { TextPlugin } from "gsap/TextPlugin"; // Import TextPlugin
import { initDragonController } from "./dragonController.js";

gsap.registerPlugin(TextPlugin); // Đăng ký plugin

// ===== FUNCTION INTRO VỚI HIỆU ỨNG TYPEWRITER =====
function playIntroAnimation() {
  const introTl = gsap.timeline();
  const mainGreeting = ".main-greeting";
  const greetingWrappers = gsap.utils.toArray(".greeting-wrapper");
  const overlay = "#intro-overlay";

  gsap.set(greetingWrappers, { autoAlpha: 0 }); // Ẩn các wrapper lúc đầu

  // 1. Lời chúc chính hiện ra
  introTl.to(mainGreeting, {
    autoAlpha: 1,
    y: 0,
    duration: 1.5,
    ease: "power2.out",
  });
  // 2. Tạm dừng
  introTl.to({}, { duration: 1 });
  // 3. Lời chúc chính mờ đi
  introTl.to(mainGreeting, {
    autoAlpha: 0,
    y: -20,
    duration: 1,
    ease: "power2.in",
  });
  // 4. CHUỖI ANIMATION GÕ CHỮ
  introTl.to({}, { duration: 0.5 }); // Khoảng lặng nhỏ

  greetingWrappers.forEach((wrapper) => {
    const greeting = wrapper.querySelector(".sub-greeting");
    const originalText = greeting.textContent;
    greeting.textContent = "";

    introTl.to(wrapper, { autoAlpha: 1, duration: 0.3 }); // Hiện wrapper
    introTl.to(greeting, {
      duration: originalText.length * 0.05, // Tốc độ gõ chữ
      text: originalText,
      ease: "none",
    });
    introTl.to({}, { duration: 1.2 }); // Dừng lại đọc
    introTl.to(wrapper, { autoAlpha: 0, duration: 0.5 }); // Mờ đi
  });

  // 5. Toàn bộ lớp phủ mờ dần đi
  introTl.to(overlay, {
    opacity: 0,
    duration: 1.5,
    onComplete: () => {
      document.querySelector(overlay).style.display = "none";
    },
  });
}

// --- PHẦN 1: TẠO SAO LẤP LÁNH ---

function createStars() {
  const starsContainer = document.querySelector(".stars");
  const starCount = 250; // Tạo 150 ngôi sao

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("div");
    star.classList.add("star");

    // Vị trí ngẫu nhiên trên khắp bầu trời
    star.style.top = `${Math.random() * 100}%`;
    star.style.left = `${Math.random() * 100}%`;

    // Kích thước và độ trễ ngẫu nhiên để trông tự nhiên
    const randomSize = Math.random() * 2 + 1; // Kích thước từ 1px đến 3px
    star.style.width = `${randomSize}px`;
    star.style.height = `${randomSize}px`;

    // Animation lấp lánh vô hạn với GSAP
    gsap.to(star, {
      opacity: Math.random(), // Lấp lánh với độ mờ ngẫu nhiên
      duration: 1.5,
      repeat: -1, // Lặp lại vô hạn
      yoyo: true, // Đảo ngược animation
      delay: Math.random() * 3, // Bắt đầu lấp lánh ở các thời điểm khác nhau
      ease: "power1.inOut",
    });

    starsContainer.appendChild(star);
  }
}

// ===== FUNCTION ĐIỀU KHIỂN MODAL ĐÈN LỒNG =====
function initLanternModal() {
  const modal = document.querySelector("#lantern-modal");
  const closeBtn = document.querySelector(".modal-close-btn");
  const lanternContainer = document.querySelector(".lantern-container");

  if (!modal || !closeBtn || !lanternContainer) {
    console.error("Không tìm thấy các phần tử của Modal!");
    return;
  }

  // SỬ DỤNG EVENT DELEGATION ĐỂ LẮNG NGHE CLICK
  // vì các đèn lồng được tạo ra động
  lanternContainer.addEventListener("click", (event) => {
    // Kiểm tra xem phần tử được click có phải là đèn lồng không
    const lantern = event.target.closest(".svg-lantern-wrapper");

    if (lantern) {
      modal.classList.add("modal-visible");
    }
  });

  // Logic để đóng modal
  function closeModal() {
    modal.classList.remove("modal-visible");
  }

  closeBtn.addEventListener("click", closeModal);

  // Đóng modal khi click vào vùng nền mờ bên ngoài
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
}

// --- PHẦN 2: TẠO ĐÈN LỒNG SVG BAY LÊN ---
function createSVGLanterns() {
  const lanternContainer = document.querySelector(".lantern-container");
  if (!lanternContainer) return;

  // ===== LOGIC RESPONSIVE MỚI =====
  const isMobile = window.innerWidth <= 768;
  const lanternCount = isMobile ? 2 : 3; // Ít đèn lồng hơn trên di động

  for (let i = 0; i < lanternCount; i++) {
    // SỬA LỖI 1: Tạo ID duy nhất cho mỗi gradient để tránh xung đột
    const uniqueId = Math.random().toString(36).substring(7);
    const lanternHTML = `
      <div class="Lantern-modern">
        <svg viewBox="0 0 100 150" style="overflow: visible;">  
          <defs>
            <linearGradient id="capGradient-${uniqueId}" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" style="stop-color:#333" /><stop offset="50%" style="stop-color:#1a1a1a" /><stop offset="100%" style="stop-color:#333" /></linearGradient>
            <linearGradient id="bodyGradient-${uniqueId}" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#d44a0b" /><stop offset="50%" style="stop-color:#ffde34" /><stop offset="100%" style="stop-color:#d44a0b" /></linearGradient>
          </defs>
          <ellipse cx="50" cy="135" rx="40" ry="12" fill="url(#capGradient-${uniqueId})" />
          <rect x="10" y="15" width="80" height="120" rx="20" fill="url(#bodyGradient-${uniqueId})" />
          <rect x="25" y="15" width="6" height="120" fill="#a12c00" fill-opacity="0.5" /><rect x="47" y="15" width="6" height="120" fill="#a12c00" fill-opacity="0.5" /><rect x="69" y="15" width="6" height="120" fill="#a12c00" fill-opacity="0.5" />
          <ellipse cx="50" cy="15" rx="40" ry="12" fill="url(#capGradient-${uniqueId})" />
        </svg>
      </div>`;

    const lanternWrapper = document.createElement("div");
    lanternWrapper.classList.add("svg-lantern-wrapper");
    lanternWrapper.innerHTML = lanternHTML;
    lanternContainer.appendChild(lanternWrapper);

    // SỬA LỖI 2: Thêm logic để đèn lồng nhỏ hơn trên di động
    const scaleRange = isMobile ? [0.2, 0.4] : [0.4, 0.9];
    const randomScale =
      Math.random() * (scaleRange[1] - scaleRange[0]) + scaleRange[0];

    const randomLeft = Math.random() * 90 + 5;
    const randomDuration = Math.random() * 12 + 10;
    const randomDelay = Math.random() * 15;

    gsap.set(lanternWrapper, { left: `${randomLeft}%`, scale: randomScale });
    gsap.to(lanternWrapper, {
      y: `-${window.innerHeight + 300}`,
      duration: randomDuration,
      delay: randomDelay,
      ease: "power1.inOut",
      onComplete: () => lanternWrapper.remove(),
    });
    gsap.to(lanternWrapper, {
      rotation: "random(-5, 5)",
      duration: "random(3, 5)",
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }
}
// ===== FUNCTION MỚI: TẠO SAO BĂNG =====
function createShootingStar() {
  const sky = document.querySelector(".sky");
  if (!sky) return;

  const star = document.createElement("div");
  star.classList.add("shooting-star");
  sky.appendChild(star);

  // --- Thuộc tính ngẫu nhiên ---
  const randomTopStart = Math.random() * (window.innerHeight / 2);
  const randomScale = Math.random() * 0.6 + 0.4;
  const randomDuration = Math.random() * 2 + 1.5; // Tăng thời gian tối thiểu một chút

  // --- Định nghĩa tọa độ bắt đầu và kết thúc ---
  const startX = -200;
  const startY = randomTopStart;
  const endX = window.innerWidth + 200;
  const endY = startY + 300; // Bay chéo xuống

  // --- TÍNH TOÁN GÓC BAY CHÍNH XÁC ---
  const dx = endX - startX;
  const dy = endY - startY;
  const angle = Math.atan2(dy, dx) * (180 / Math.PI); // Chuyển từ Radian sang Độ

  // Áp dụng góc quay ngay lập tức trước khi animation bắt đầu
  gsap.set(star, { rotation: angle });

  // Dùng fromTo để định nghĩa animation
  gsap.fromTo(
    star,
    {
      // Bắt đầu
      x: startX,
      y: startY,
      opacity: 1,
      scale: randomScale,
    },
    {
      // Kết thúc
      x: endX,
      y: endY,
      opacity: 0,
      duration: randomDuration,
      ease: "none", // THAY ĐỔI 1: Chuyển động thẳng đều, siêu mượt
      onComplete: () => {
        star.remove();
      },
    }
  );
}
function launchShootingStarLoop() {
  // Thời gian chờ ngẫu nhiên từ 2 đến 8 giây
  const randomDelay = Math.random() * 6000 + 2000;

  setTimeout(() => {
    createShootingStar(); // Bắn một ngôi sao băng
    launchShootingStarLoop(); // Lên lịch cho lần bắn tiếp theo
  }, randomDelay);
}
// --- PHẦN 3: ANIMATION MỞ MÀN CHÍNH ---
// --- GỌI CÁC HÀM ĐỂ BẮT ĐẦU ---
playIntroAnimation();
createStars();
launchShootingStarLoop();
createSVGLanterns();
setInterval(createSVGLanterns, 2000);

// Dòng 2: Khởi chạy bộ điều khiển RỒNG
initDragonController();
initLanternModal();

const tl = gsap.timeline({ delay: 0.5 }); // Bắt đầu sau 0.5s

// Ẩn các đối tượng lúc đầu
gsap.set(".moon", { opacity: 0, scale: 0 });
gsap.set([".title", ".subtitle"], { opacity: 0, y: 30 });

tl.to(".moon", {
  duration: 2,
  opacity: 1,
  scale: 1,
  ease: "back.out(1.7)", // Hiệu ứng nảy ra rất đẹp
}).to(
  [".title", ".subtitle"],
  {
    duration: 1.5,
    opacity: 1,
    y: 0,
    stagger: 0.3, // .title hiện ra trước .subtitle 0.3s
    ease: "power2.out",
  },
  "-=1"
); // Bắt đầu sớm hơn 1s so với lúc animation trước kết thúc

// --- GỌI CÁC HÀM ĐỂ BẮT ĐẦU ---
createStars();
// createRandomLanterns();

// // Bonus: Tạo lại đèn lồng liên tục
// setInterval(createRandomLanterns, 15000); // Cứ mỗi 15 giây lại có một đợt đèn lồng mới
