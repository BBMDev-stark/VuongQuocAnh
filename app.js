const scriptURL =
  "https://script.google.com/macros/s/AKfycbyLCDHlSQnZWCGFkoFFdvXfnsR6MLdCwV6ONc8X_HxjphVWSA1FcD8eB6Rr9QUChP_O/exec"; // Thay link của bạn vào đây
const form = document.getElementById("contactForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Hiệu ứng nút bấm khi đang gửi
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalContent = submitBtn.innerHTML;
  submitBtn.innerHTML = `
      <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <span>Đang gửi thông tin...</span>
    `;
  submitBtn.disabled = true;

  fetch(scriptURL, {
    method: "POST",
    body: new FormData(form),
  })
    .then((response) => {
      // Thông báo thành công chuyên nghiệp
      Swal.fire({
        title: "Gửi thành công!",
        text: "Cảm ơn bạn, chúng tôi sẽ sớm liên hệ tư vấn.",
        icon: "success",
        confirmButtonText: "Tuyệt vời",
        confirmButtonColor: "#10b981", // Màu xanh lục đồng bộ form
        background: "#ffffff",
        borderRadius: "20px",
        showClass: {
          popup: "animate__animated animate__fadeInUp",
        },
      });

      submitBtn.innerHTML = originalContent;
      submitBtn.disabled = false;
      form.reset();
    })
    .catch((error) => {
      console.error("Lỗi!", error.message);

      // Thông báo lỗi
      Swal.fire({
        title: "Có lỗi xảy ra!",
        text: "Không thể kết nối máy chủ. Vui lòng thử lại sau.",
        icon: "error",
        confirmButtonText: "Đóng",
        confirmButtonColor: "#ef4444",
      });

      submitBtn.innerHTML = originalContent;
      submitBtn.disabled = false;
    });
});

// Navbar scroll effect
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("nav-scrolled");
  } else {
    navbar.classList.remove("nav-scrolled");
  }
});

// Mobile menu toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenu = document.getElementById("mobileMenu");

mobileMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
  });
});

// Form submission
const contactForm = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData);
  console.log("Form submitted:", data);
  contactForm.classList.add("hidden");
  successMessage.classList.remove("hidden");
});

function resetForm() {
  contactForm.reset();
  contactForm.classList.remove("hidden");
  successMessage.classList.add("hidden");
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});
