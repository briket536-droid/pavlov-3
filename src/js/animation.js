import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Регистрируем плагин
gsap.registerPlugin(ScrollTrigger);

// Показываем страницу только после полной загрузки
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// ВОТ ЭТА СТРОКА ПОТЕРЯЛАСЬ — Оборачиваем все анимации, чтобы они ждали загрузки DOM
document.addEventListener("DOMContentLoaded", function () {

  // --- 1. Навигация (твой фикс с clearProps) ---
  gsap.from(".anim-nav-logo", {
    opacity: 0,
    filter: "blur(15px)",
    scale: 1.1,
    duration: 1.2,
    ease: "power3.inOut",
    delay: 0.1,
    clearProps: "all" 
  });

  gsap.from(".anim-nav-info", {
    opacity: 0,
    filter: "blur(10px)",
    y: -15,
    duration: 1.0,
    ease: "power3.out",
    delay: 0.4,
    clearProps: "all" 
  });

  gsap.from(".anim-nav-cta", {
    opacity: 0,
    filter: "blur(10px)",
    y: -15,
    duration: 1.0,
    ease: "power3.out",
    delay: 0.3,
    clearProps: "all" 
  });

  // --- Hero ---
  gsap.from(".anim-hero-title", { scale: 1.15, filter: "blur(12px)", opacity: 0, duration: 1.4, ease: "expo.out", delay: 0.3 });
  gsap.from(".anim-hero-subtitle", { filter: "blur(10px)", opacity: 0, y: 20, duration: 1.2, ease: "expo.out", delay: 0.6 });
  gsap.from(".anim-hero-form", { y: 30, opacity: 0, filter: "blur(6px)", duration: 1.0, ease: "power2.out", delay: 0.9 });
  gsap.from(".anim-hero-img", { scale: 1.2, filter: "blur(20px)", opacity: 0, duration: 1.8, ease: "expo.out", delay: 0.4 });
  gsap.from(".anim-hero-frame", { opacity: 0, scale: 0.8, duration: 1.5, ease: "power2.out", delay: 1.2 });
  gsap.from(".anim-hero-icon", { opacity: 0, scale: 0.5, rotation: -45, duration: 1.2, ease: "back.out(1.5)", delay: 1.0 });

  // --- Секция 2: Стерилизация ---
  gsap.from(".anim-sec2-title", {
    scrollTrigger: { trigger: ".anim-sec2-title", start: "top 85%", toggleActions: "play none none reverse" },
    filter: "blur(15px)", scale: 0.95, opacity: 0, duration: 1.5, ease: "power3.out"
  });
  gsap.from(".anim-sec2-metric", {
    scrollTrigger: { trigger: ".anim-sec2-metric", start: "top 85%", toggleActions: "play none none reverse" },
    filter: "blur(12px)", opacity: 0, y: 20, duration: 1.2, stagger: 0.15, ease: "expo.out"
  });
  gsap.from(".anim-sec2-brand", {
    scrollTrigger: { trigger: ".anim-sec2-brand", start: "top 90%" },
    opacity: 0, y: 15, duration: 1.0, ease: "power2.out"
  });
  gsap.from(".anim-sec2-img", {
    scrollTrigger: { trigger: ".anim-sec2-img", start: "top 85%", toggleActions: "play none none reverse" },
    scale: 1.3, filter: "blur(20px)", opacity: 0, duration: 1.5, ease: "power2.out"
  });

  // --- Секция 3: Цены ---
  gsap.from(".anim-sec3-title", {
    scrollTrigger: { trigger: ".anim-sec3-title", start: "top 85%", toggleActions: "play none none reverse" },
    filter: "blur(12px)", scale: 0.97, opacity: 0, duration: 1.4, ease: "power3.out"
  });
  gsap.from(".anim-sec3-subtitle", {
    scrollTrigger: { trigger: ".anim-sec3-subtitle", start: "top 85%", toggleActions: "play none none reverse" },
    y: 40, opacity: 0, duration: 1.0, ease: "power2.out"
  });
  gsap.from(".anim-sec3-text", {
    scrollTrigger: { trigger: ".anim-sec3-text", start: "top 90%", toggleActions: "play none none reverse" },
    y: 30, opacity: 0, stagger: 0.2, duration: 0.9, ease: "power2.out"
  });
  gsap.from(".anim-sec3-price", {
    scrollTrigger: { trigger: ".anim-sec3-price", start: "top 90%", toggleActions: "play none none reverse" },
    y: 20, opacity: 0, duration: 0.8, ease: "power2.out"
  });
  gsap.from(".anim-sec3-gallery-img", {
    scrollTrigger: { trigger: ".anim-sec3-gallery-img", start: "top 100%", toggleActions: "play none none reverse" },
    yPercent: 100, duration: 1.2, stagger: 0.15, ease: "power4.out"
  });

  // --- Секция 4: Запись ---
  gsap.from(".anim-sec4-title", {
    scrollTrigger: { trigger: ".anim-sec4-title", start: "top 85%", toggleActions: "play none none reverse" },
    filter: "blur(15px)", scale: 0.95, opacity: 0, duration: 1.5, ease: "power3.out"
  });
  gsap.from(".anim-sec4-card", {
    scrollTrigger: { trigger: ".anim-sec4-card", start: "top 85%", toggleActions: "play none none reverse" },
    filter: "blur(10px)", y: 30, opacity: 0, stagger: 0.2, duration: 1.2, ease: "expo.out"
  });
  gsap.from(".anim-sec4-img", {
    scrollTrigger: { trigger: ".anim-sec4-img", start: "top 85%", toggleActions: "play none none reverse" },
    scale: 1.2, filter: "blur(20px)", opacity: 0, duration: 1.8, ease: "power2.out"
  });

  // --- Секция 5: Отзывы ---
  gsap.from(".anim-sec5-label", {
    scrollTrigger: { trigger: ".anim-sec5-label", start: "top 90%", toggleActions: "play none none reverse" },
    letterSpacing: "10px", opacity: 0, duration: 1.2, ease: "power2.out"
  });
  gsap.from(".anim-sec5-title", {
    scrollTrigger: { trigger: ".anim-sec5-title", start: "top 85%", toggleActions: "play none none reverse" },
    filter: "blur(12px)", scale: 0.95, opacity: 0, duration: 1.4, ease: "power3.out"
  });
  gsap.from(".anim-sec5-quote", {
    scrollTrigger: { trigger: ".anim-sec5-quote", start: "top 90%", toggleActions: "play none none reverse" },
    filter: "blur(8px)", y: 15, opacity: 0, duration: 1.0, ease: "power2.out"
  });
  gsap.from(".anim-sec5-review", {
    scrollTrigger: { trigger: ".anim-sec5-review", start: "top 85%", toggleActions: "play none none reverse" },
    y: 30, opacity: 0, stagger: 0.2, duration: 0.9, ease: "power2.out"
  });
  gsap.from(".anim-sec5-img", {
    scrollTrigger: { trigger: ".anim-sec5-img", start: "top 85%", toggleActions: "play none none reverse" },
    scale: 1.2, filter: "blur(15px)", opacity: 0, duration: 1.6, ease: "power2.out"
  });
  gsap.from(".anim-sec5-frame", {
    scrollTrigger: { trigger: ".anim-sec5-frame", start: "top 90%", toggleActions: "play none none reverse" },
    opacity: 0, scale: 0.8, duration: 1.2, ease: "power2.out"
  });
  gsap.from(".anim-sec5-badge", {
    scrollTrigger: { trigger: ".anim-sec5-badge", start: "top 90%", toggleActions: "play none none reverse" },
    scale: 0.7, opacity: 0, duration: 0.8, ease: "back.out(1.5)"
  });

  // --- Секция 6: Забота ---
  gsap.from(".anim-sec6-title", {
    scrollTrigger: { trigger: ".anim-sec6-title", start: "top 85%", toggleActions: "play none none reverse" },
    filter: "blur(15px)", scale: 0.95, opacity: 0, duration: 1.5, ease: "power3.out"
  });
  gsap.from(".anim-sec6-subtitle", {
    scrollTrigger: { trigger: ".anim-sec6-subtitle", start: "top 90%", toggleActions: "play none none reverse" },
    filter: "blur(8px)", y: 15, opacity: 0, duration: 1.0, ease: "power2.out"
  });
  gsap.from(".anim-sec6-item", {
    scrollTrigger: { trigger: ".anim-sec6-item", start: "top 85%", toggleActions: "play none none reverse" },
    x: -30, opacity: 0, stagger: 0.2, duration: 0.9, ease: "power2.out"
  });
  gsap.from(".anim-sec6-badge", {
    scrollTrigger: { trigger: ".anim-sec6-badge", start: "top 90%", toggleActions: "play none none reverse" },
    scale: 0.8, opacity: 0, duration: 0.9, ease: "back.out(1.7)"
  });
  gsap.from(".anim-sec6-img", {
    scrollTrigger: { trigger: ".anim-sec6-img", start: "top 85%", toggleActions: "play none none reverse" },
    scale: 1.2, filter: "blur(18px)", opacity: 0, duration: 1.6, ease: "power2.out"
  });
  gsap.from(".anim-sec6-frame-top", {
    scrollTrigger: { trigger: ".anim-sec6-frame-top", start: "top 90%", toggleActions: "play none none reverse" },
    opacity: 0, x: -20, y: -20, duration: 1.2, ease: "power2.out", delay: 0.3
  });
  gsap.from(".anim-sec6-frame-bottom", {
    scrollTrigger: { trigger: ".anim-sec6-frame-bottom", start: "top 90%", toggleActions: "play none none reverse" },
    opacity: 0, x: 20, y: 20, duration: 1.2, ease: "power2.out", delay: 0.5
  });

  // --- Секция 7: FAQ ---
  gsap.from(".anim-sec7-title", {
    scrollTrigger: { trigger: ".anim-sec7-title", start: "top 85%", toggleActions: "play none none reverse" },
    y: 200, filter: "blur(20px) contrast(200%)", opacity: 0, duration: 1.5, ease: "expo.out"
  });
  gsap.from(".anim-sec7-faq", {
    scrollTrigger: { trigger: ".anim-sec7-faq", start: "top 85%", toggleActions: "play none none reverse" },
    x: 100, opacity: 0, stagger: 0.3, duration: 2, ease: "power1.out"
  });
  gsap.fromTo(".anim-sec7-img",
    { clipPath: "inset(45% 0 45% 0)" },
    {
      scrollTrigger: { trigger: ".anim-sec7-img", start: "top 85%", toggleActions: "play none none reverse" },
      clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "power2.inOut"
    }
  );
  gsap.from(".anim-sec7-frame", {
    scrollTrigger: { trigger: ".anim-sec7-frame", start: "top 90%", toggleActions: "play none none reverse" },
    opacity: 0, scale: 0.85, rotation: -3, duration: 1.4, ease: "power2.out", delay: 0.3
  });
  gsap.from(".anim-sec7-caption", {
    scrollTrigger: { trigger: ".anim-sec7-caption", start: "top 95%", toggleActions: "play none none reverse" },
    x: -50, opacity: 0, duration: 1.0, ease: "power3.out"
  });

  // --- Секция 8: Форма ---
  gsap.from(".anim-sec8-title", {
    scrollTrigger: { trigger: ".anim-sec8-title", start: "top 85%", toggleActions: "play none none reverse" },
    y: 200, filter: "blur(20px) contrast(200%)", opacity: 0, duration: 1.5, ease: "expo.out"
  });
  gsap.from(".anim-sec8-subtitle", {
    scrollTrigger: { trigger: ".anim-sec8-subtitle", start: "top 90%", toggleActions: "play none none reverse" },
    filter: "blur(10px)", y: 20, opacity: 0, duration: 1.2, ease: "power2.out"
  });
  gsap.from(".anim-sec8-field", {
    scrollTrigger: { trigger: ".anim-sec8-field", start: "top 85%", toggleActions: "play none none reverse" },
    x: -20, opacity: 0, stagger: 0.15, duration: 0.9, ease: "power2.out"
  });
  gsap.from(".anim-sec8-btn", {
    scrollTrigger: { trigger: ".anim-sec8-btn", start: "top 90%", toggleActions: "play none none reverse" },
    scale: 0.9, filter: "blur(5px)", opacity: 0, duration: 0.8, ease: "back.out(1.7)"
  });
  gsap.from(".anim-sec8-legal", {
    scrollTrigger: { trigger: ".anim-sec8-legal", start: "top 95%", toggleActions: "play none none reverse" },
    opacity: 0, y: 10, duration: 0.6, ease: "power2.out"
  });

  // --- Футер ---
  gsap.from(".anim-footer-title", {
    scrollTrigger: { trigger: ".anim-footer-title", start: "top 95%", toggleActions: "play none none reverse" },
    x: -60, filter: "blur(12px)", opacity: 0, duration: 1.2, ease: "power3.out"
  });
  gsap.from(".anim-footer-copy", {
    scrollTrigger: { trigger: ".anim-footer-copy", start: "top 95%", toggleActions: "play none none reverse" },
    x: -40, filter: "blur(8px)", opacity: 0, duration: 1.0, ease: "power2.out", delay: 0.2
  });
  gsap.from(".anim-footer-link", {
    scrollTrigger: { trigger: ".anim-footer-link", start: "top 95%", toggleActions: "play none none reverse" },
    y: 20, opacity: 0, stagger: 0.15, duration: 0.8, ease: "power2.out", delay: 0.3
  });
  gsap.from(".anim-footer-address", {
    scrollTrigger: { trigger: ".anim-footer-address", start: "top 95%", toggleActions: "play none none reverse" },
    x: 60, filter: "blur(12px)", opacity: 0, duration: 1.2, ease: "power3.out", delay: 0.1
  });
  gsap.from(".anim-footer-phone", {
    scrollTrigger: { trigger: ".anim-footer-phone", start: "top 95%", toggleActions: "play none none reverse" },
    x: 50, filter: "blur(10px)", opacity: 0, duration: 1.0, ease: "power2.out", delay: 0.35
  });

}); // А вот и та самая закрывающая скобка, которая теперь на своем месте!