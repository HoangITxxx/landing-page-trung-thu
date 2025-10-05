// File: characterController.js
import { gsap } from "gsap";

export function initCharacterController() {
  const container = document.querySelector("#character-container");
  const boy = document.querySelector("#boy");
  const dragonLantern = document.querySelector("#dragon-lantern");

  if (!container || !boy || !dragonLantern) {
    console.error("Character elements not found!");
    return;
  }

  // --- Tạo hiệu ứng lơ lửng cho đèn lồng ---
  gsap.to(dragonLantern, {
    y: -15, // Di chuyển lên 15px
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  // --- Logic di chuyển theo chuột ---

  // Sử dụng quickTo để tối ưu hóa hiệu năng, rất mượt cho việc tracking chuột
  const xTo = gsap.quickTo(container, "x", { duration: 0.6, ease: "power3" });
  const yTo = gsap.quickTo(container, "y", { duration: 0.6, ease: "power3" });

  let lastX = window.innerWidth / 2; // Vị trí X cuối cùng của chuột

  window.addEventListener("mousemove", (e) => {
    const { clientX, clientY } = e;

    // Cập nhật vị trí của container
    // Trừ đi một nửa kích thước cửa sổ để tâm 0,0 là giữa màn hình
    xTo(clientX - window.innerWidth / 2);
    yTo(clientY - window.innerHeight / 2);

    // --- Logic lật hướng nhân vật ---
    if (clientX < lastX) {
      // Di chuột sang trái -> lật hình
      gsap.to([boy, dragonLantern], { scaleX: -1, duration: 0.3 });
    } else if (clientX > lastX) {
      // Di chuột sang phải -> trở về bình thường
      gsap.to([boy, dragonLantern], { scaleX: 1, duration: 0.3 });
    }

    // Cập nhật lại vị trí X cuối cùng
    lastX = clientX;
  });
}
