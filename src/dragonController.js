// File: dragonController.js
import { gsap } from "gsap";

export function initDragonController() {
  const container = document.querySelector("#dragon-container");
  if (!container) return;

  // ===== LOGIC RESPONSIVE MỚI =====
  const isMobile = window.innerWidth <= 768;

  // --- Cấu hình Rồng Phương Đông ---
  const SEGMENT_COUNT = isMobile ? 12 : 15; // Rồng ngắn hơn trên di động
  const HEAD_SIZE = isMobile ? 50 : 80; // Rồng nhỏ hơn trên di động
  const DRAG_FACTOR = 0.15; // Độ "ì", số càng nhỏ rồng càng "lười" và mượt
  const SEGMENT_SPACING = 0.5; // Khoảng cách giữa các đốt (nhỏ hơn 1 để chúng gối lên nhau)
  const MIN_TAIL_SCALE = 0.4;

  const parts = [];
  const partPositions = [];
  const mousePos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

  // --- Tạo ra các bộ phận của rồng ---
  for (let i = 0; i < SEGMENT_COUNT; i++) {
    const part = document.createElement("img");
    part.classList.add("dragon-part");

    // THAY ĐỔI 3: Cập nhật công thức tính kích thước để nó không bị quá nhỏ.
    // Công thức cũ: const scale = 1 - i / SEGMENT_COUNT;
    // Công thức mới sẽ tính toán kích thước giảm dần từ 1 (100%) xuống MIN_TAIL_SCALE (40%).
    const progress = i / (SEGMENT_COUNT - 1); // Tính tiến độ từ đầu (0) đến đuôi (1)
    const scale = 1 - progress * (1 - MIN_TAIL_SCALE);
    const size = HEAD_SIZE * scale;

    // Logic chọn ảnh cho từng bộ phận (giữ nguyên)
    if (i === 0) {
      part.src = "/dragon-head.png";
    } else if (i === SEGMENT_COUNT - 1) {
      part.src = "/dragon-tail.png";
    } else {
      part.src = "/dragon-body.png";
    }

    part.style.zIndex = SEGMENT_COUNT - i;

    gsap.set(part, {
      width: size,
      height: size,
      x: window.innerWidth / 2 - size / 2,
      y: window.innerHeight / 2 - size / 2,
    });

    container.appendChild(part);
    parts.push(part);
    partPositions.push({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  }
  window.addEventListener("mousemove", (e) => {
    mousePos.x = e.clientX;
    mousePos.y = e.clientY;
  });
  // Thêm sự kiện touch cho di động
  window.addEventListener("touchmove", (e) => {
    mousePos.x = e.touches[0].clientX;
    mousePos.y = e.touches[0].clientY;
  });

  // --- Lắng nghe sự kiện di chuyển chuột ---
  window.addEventListener("mousemove", (e) => {
    mousePos.x = e.clientX;
    mousePos.y = e.clientY;
  });

  // --- Vòng lặp Animation Chính ---
  gsap.ticker.add(() => {
    // 1. Cập nhật vị trí logic của đầu rồng (theo chuột)
    let leaderPos = partPositions[0];
    leaderPos.x += (mousePos.x - leaderPos.x) * DRAG_FACTOR;
    leaderPos.y += (mousePos.y - leaderPos.y) * DRAG_FACTOR;

    // 2. Cập nhật vị trí logic của các đốt còn lại (theo đốt phía trước)
    for (let i = 1; i < SEGMENT_COUNT; i++) {
      leaderPos = partPositions[i - 1];
      const followerPos = partPositions[i];

      const dx = leaderPos.x - followerPos.x;
      const dy = leaderPos.y - followerPos.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      // ===== DÒNG SỬA LỖI QUAN TRỌNG =====
      // Chỉ thực hiện tính toán khi các đốt đã cách nhau ra (distance > 0)
      // để tránh lỗi chia cho 0.
      if (distance > 0) {
        const leaderSize = parseFloat(gsap.getProperty(parts[i - 1], "width"));

        // Di chuyển follower về phía leader
        followerPos.x +=
          (leaderPos.x -
            followerPos.x -
            (dx / distance) * leaderSize * SEGMENT_SPACING) *
          DRAG_FACTOR;
        followerPos.y +=
          (leaderPos.y -
            followerPos.y -
            (dy / distance) * leaderSize * SEGMENT_SPACING) *
          DRAG_FACTOR;
      }
    }

    // 3. Áp dụng vị trí và TÍNH TOÁN GÓC XOAY cho các element DOM
    for (let i = 0; i < SEGMENT_COUNT; i++) {
      const partDOM = parts[i];
      const currentPos = partPositions[i];
      const size = parseFloat(gsap.getProperty(partDOM, "width"));

      let angle = 0;
      if (i === 0) {
        // Đầu rồng nhìn theo hướng chuột
        const dx = mousePos.x - currentPos.x;
        const dy = mousePos.y - currentPos.y;
        angle = Math.atan2(dy, dx) * (180 / Math.PI);
      } else {
        // Các đốt thân nhìn theo đốt phía trước nó
        const leaderPos = partPositions[i - 1];
        const dx = leaderPos.x - currentPos.x;
        const dy = leaderPos.y - currentPos.y;
        angle = Math.atan2(dy, dx) * (180 / Math.PI);
      }

      // Áp dụng vị trí và góc xoay
      gsap.set(partDOM, {
        x: currentPos.x - size / 2,
        y: currentPos.y - size / 2,
        rotation: angle,
      });
    }
  });
}
