import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import styles from "./SplitMaskHero.module.css";

export default function SplitMaskHero() {
  const containerRef = useRef(null);
  const panelRef = useRef(null);
  const imageWrapRef = useRef(null);
  const imgRef = useRef(null);
  const textItemsRef = useRef([]);
  const [isExpanded, setIsExpanded] = useState(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Estado inicial (como Diapositiva 1: foto full-screen, panel oculto a la izquierda)
      gsap.set(panelRef.current, { xPercent: -102 });
      gsap.set(imageWrapRef.current, { xPercent: 0 });
      gsap.set(imgRef.current, { scale: 1.14 });
      gsap.set(textItemsRef.current, { opacity: 0, y: 22 });

      // Animación de entrada automática (como la transición Transformar)
      const tl = gsap.timeline({ delay: 0.45 });

      tl.to(
        panelRef.current,
        {
          xPercent: 0,
          duration: 1.15,
          ease: "power3.inOut",
        },
        0,
      )
        .to(
          imageWrapRef.current,
          {
            xPercent: 22, // Desplaza la foto hacia el centro de la mitad derecha
            duration: 1.15,
            ease: "power3.inOut",
          },
          0,
        )
        .to(
          imgRef.current,
          {
            scale: 1,
            duration: 1.25,
            ease: "power3.out",
          },
          0,
        )
        .to(
          textItemsRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power2.out",
          },
          0.55,
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Alternar entre foto completa (Diapositiva 1) y panel dividido (Diapositiva 2)
  const handleToggle = () => {
    const nextState = !isExpanded;
    setIsExpanded(nextState);

    if (nextState) {
      gsap.to(panelRef.current, {
        xPercent: 0,
        duration: 1.05,
        ease: "power3.inOut",
      });
      gsap.to(imageWrapRef.current, {
        xPercent: 22,
        duration: 1.05,
        ease: "power3.inOut",
      });
      gsap.to(imgRef.current, {
        scale: 1,
        duration: 1.15,
        ease: "power3.out",
      });
      gsap.to(textItemsRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.08,
        delay: 0.35,
        ease: "power2.out",
      });
    } else {
      gsap.to(textItemsRef.current, {
        opacity: 0,
        y: 16,
        duration: 0.3,
        ease: "power2.in",
      });
      gsap.to(panelRef.current, {
        xPercent: -102,
        duration: 1.05,
        ease: "power3.inOut",
      });
      gsap.to(imageWrapRef.current, {
        xPercent: 0,
        duration: 1.05,
        ease: "power3.inOut",
      });
      gsap.to(imgRef.current, {
        scale: 1.14,
        duration: 1.15,
        ease: "power3.inOut",
      });
    }
  };

  return (
    <section ref={containerRef} className={styles.wrapper}>
      {/* CAPA 1: Fotografía de fondo (Farol da Barra, Salvador, Bahía) */}
      <div ref={imageWrapRef} className={styles.imageStage}>
        <img
          ref={imgRef}
          //   src="https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=1920&q=85"
          src="Farol-da-Barra (1).jpg"
          alt="Costa y faro frente al mar"
        />
      </div>

      {/* CAPA 2: Panel blanco con palabra vertical calada */}
      <div ref={panelRef} className={styles.leftPanel}>
        <svg
          className={styles.panelMaskSvg}
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <mask id="vertical-knockout-mask">
              {/* Blanco = visible (panel blanco); Negro = calado transparente */}
              <rect width="1000" height="1000" fill="white" />
              <text
                x="915"
                y="500"
                fill="red"
                fontFamily="Poppins, sans-serif"
                fontWeight="900"
                fontSize="245"
                letterSpacing="12"
                textAnchor="middle"
                dominantBaseline="central"
                transform="rotate(-90 915 500)"
              >
                BRASIL
              </text>
            </mask>
          </defs>
          <rect
            width="1000"
            height="1000"
            fill="#ffffff"
            mask="url(#vertical-knockout-mask)"
          />
        </svg>

        {/* Textos editoriales */}
        <div className={styles.editorialContent}>
          <span
            ref={(el) => (textItemsRef.current[0] = el)}
            className={styles.badge}
          >
            BRASIL
          </span>

          <h1
            ref={(el) => (textItemsRef.current[1] = el)}
            className={styles.heading}
          >
            DONDE LA HISTORIA ENCUENTRA EL MAR
          </h1>

          <p
            ref={(el) => (textItemsRef.current[2] = el)}
            className={styles.description}
          >
            El Faro de la Barra, uno de los íconos postales más emblemáticos de
            Brasil, se alza imponente sobre la costa de Salvador, en Bahía.
          </p>
        </div>
      </div>

      {/* CAPA 2: Panel blanco con palabra vertical calada por CSS */}
      {/* <div ref={panelRef} className={styles.leftPanel}>
        <div className={styles.knockoutBackdrop} aria-hidden="true" />

        Textos editoriales
        <div className={styles.editorialContent}>
          <span
            ref={(el) => (textItemsRef.current[0] = el)}
            className={styles.badge}
          >
            BRASIL
          </span>

          <h1
            ref={(el) => (textItemsRef.current[1] = el)}
            className={styles.heading}
          >
            DONDE LA HISTORIA ENCUENTRA EL MAR
          </h1>

          <p
            ref={(el) => (textItemsRef.current[2] = el)}
            className={styles.description}
          >
            El Faro de la Barra, uno de los íconos postales más emblemáticos de
            Brasil, se alza imponente sobre la costa de Salvador, en Bahía.
          </p>
        </div>
      </div> */}

      {/* Botón para probar el efecto Morph ida y vuelta */}
      <button type="button" onClick={handleToggle} className={styles.toggleBtn}>
        {isExpanded ? "Ver foto completa" : "Desplegar panel"}
      </button>
    </section>
  );
}
