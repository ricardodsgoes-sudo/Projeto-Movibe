/* ============================================================
   Movibe Sports — Home Page Animations & Hover Effects
   ============================================================ */

(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Efeito Magnético nos Botões e Cards ------------------------- */
  function setupMagneticEffects() {
    if (reduceMotion) return;

    // Seletor para botões e cards de benefícios
    const targets = document.querySelectorAll(".mv-btn, .mv-benefit-card");
    
    targets.forEach((element) => {
      element.addEventListener("pointermove", (event) => {
        const rect = element.getBoundingClientRect();
        // Distância relativa ao centro do elemento (-0.5 a 0.5)
        const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
        const y = (event.clientY - rect.top - rect.height / 2) / rect.height;
        
        // Aplica o deslocamento físico (máximo de 8px)
        const factor = element.classList.contains("mv-benefit-card") ? 5 : 8;
        element.style.transform = `translate3d(${x * factor}px, ${y * factor}px, 0)`;
        
        // Adiciona um brilho sutil ou efeito no card
        if (element.classList.contains("mv-benefit-card")) {
          element.style.borderColor = "rgba(230, 0, 126, 0.15)";
        }
      });

      element.addEventListener("pointerleave", () => {
        // Retorna ao estado original com transição suave
        element.style.transform = "";
        if (element.classList.contains("mv-benefit-card")) {
          element.style.borderColor = "";
        }
      });
    });
  }

  /* ---- Animação de Entrada dos Elementos da Hero (AnimeJS) --------- */
  async function animateHero() {
    // Garante visibilidade caso o usuário prefira movimento reduzido ou a biblioteca falhe
    const fallback = () => {
      document.body.classList.add("mv-loaded");
      // Certifica que os elementos fiquem visíveis por CSS se houver falha
      const anims = document.querySelectorAll(".mv-anim");
      anims.forEach(el => el.style.opacity = "1");
    };

    if (reduceMotion) {
      fallback();
      return;
    }

    try {
      // Carrega Anime.js assincronamente da CDN
      const animeModule = await import("https://cdn.jsdelivr.net/npm/animejs@4.0.0-beta.2/+esm");
      const anime = animeModule.default || animeModule;

      // Define estado inicial
      anime.set(".mv-anim", { opacity: 0, translateY: 30 });
      anime.set(".mv-logo-anim", { opacity: 0, scale: 0.8 });
      anime.set(".mv-hero-img-container", { opacity: 0, rotate: 6, scale: 0.95 });
      anime.set(".mv-splash", { opacity: 0, scale: 0.7 });

      const timeline = anime.timeline({
        easing: "easeOutQuart",
        duration: 800
      });

      timeline
        // 1. Revela a logo no cabeçalho
        .add({
          targets: ".mv-logo-anim",
          opacity: [0, 1],
          scale: [0.8, 1],
          duration: 600
        })
        // 2. Splashes de tinta decorativos
        .add({
          targets: ".mv-splash",
          opacity: [0, 0.85],
          scale: [0.7, 1],
          delay: anime.stagger(150),
          duration: 1000
        }, "-=400")
        // 3. Imagem da Hero principal
        .add({
          targets: ".mv-hero-img-container",
          opacity: [0, 1],
          rotate: [6, 2],
          scale: [0.95, 1],
          duration: 900
        }, "-=800")
        // 4. Headline, Subheadline e CTAs (Staggered)
        .add({
          targets: ".mv-anim",
          opacity: [0, 1],
          translateY: [30, 0],
          delay: anime.stagger(120)
        }, "-=700")
        // 5. Cards de Benefícios
        .add({
          targets: ".mv-benefit-card",
          opacity: [0, 1],
          translateY: [40, 0],
          delay: anime.stagger(100),
          duration: 800
        }, "-=600");

      document.body.classList.add("mv-loaded");

    } catch (error) {
      console.warn("Falha ao carregar animações da CDN. Executando fallback estático.", error);
      fallback();
    }
  }

/* ---- Efeito Scroll Reveal com AnimeJS ------------------------------ */
  async function setupScrollReveal() {
    if (reduceMotion) return;

    try {
      const animeModule = await import("https://cdn.jsdelivr.net/npm/animejs@4.0.0-beta.2/+esm");
      const anime = animeModule.default || animeModule;

      const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.15
      };

      const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target;

            // 1. Seção Nossas Aulas e Serviços
            if (target.classList.contains("mv-services-section")) {
              anime({
                targets: target.querySelectorAll(".mv-section-header > *, .mv-service-card"),
                opacity: [0, 1],
                translateY: [40, 0],
                delay: anime.stagger(100),
                duration: 800,
                easing: "easeOutQuart"
              });
              observer.unobserve(target);
            }

            // 2. Seção Como Funciona
            else if (target.classList.contains("mv-how-section")) {
              anime({
                targets: target.querySelectorAll(".mv-how-copy > *, .mv-step-item"),
                opacity: [0, 1],
                translateY: [40, 0],
                delay: anime.stagger(100),
                duration: 800,
                easing: "easeOutQuart"
              });
              observer.unobserve(target);
            }

            // 3. Seção Movibe na Prática
            else if (target.classList.contains("mv-practice-section")) {
              anime({
                targets: target.querySelectorAll(".mv-practice-copy > *, .mv-practice-carousel-wrapper"),
                opacity: [0, 1],
                translateY: [40, 0],
                delay: anime.stagger(120),
                duration: 900,
                easing: "easeOutQuart"
              });
              observer.unobserve(target);
            }

            // 4. Seção Estatísticas
            else if (target.classList.contains("mv-stats-section")) {
              anime({
                targets: target.querySelectorAll(".mv-stat-item"),
                opacity: [0, 1],
                translateY: [30, 0],
                delay: anime.stagger(100),
                duration: 700,
                easing: "easeOutQuart"
              });
              observer.unobserve(target);
            }
          }
        });
      }, observerOptions);

      // Registra observadores
      const sections = document.querySelectorAll(
        ".mv-services-section, .mv-how-section, .mv-practice-section, .mv-stats-section"
      );

      sections.forEach((sec) => {
        // Define estados iniciais transparentes antes da entrada
        if (sec.classList.contains("mv-services-section")) {
          anime.set(sec.querySelectorAll(".mv-section-header > *, .mv-service-card"), { opacity: 0, translateY: 40 });
        } else if (sec.classList.contains("mv-how-section")) {
          anime.set(sec.querySelectorAll(".mv-how-copy > *, .mv-step-item"), { opacity: 0, translateY: 40 });
        } else if (sec.classList.contains("mv-practice-section")) {
          anime.set(sec.querySelectorAll(".mv-practice-copy > *, .mv-practice-carousel-wrapper"), { opacity: 0, translateY: 40 });
        } else if (sec.classList.contains("mv-stats-section")) {
          anime.set(sec.querySelectorAll(".mv-stat-item"), { opacity: 0, translateY: 30 });
        }
        observer.observe(sec);
      });

    } catch (error) {
      console.warn("Falha ao carregar AnimeJS para Scroll Reveal.", error);
    }
  }

  function initHome() {
    setupMagneticEffects();
    // Pequeno delay para garantir que fontes e imagens estejam prontas
    setTimeout(() => {
      animateHero();
      setupScrollReveal();
    }, 150);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHome, { once: true });
  } else {
    initHome();
  }
})();
