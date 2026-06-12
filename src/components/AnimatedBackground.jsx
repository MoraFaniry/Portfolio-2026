import { useRef, useEffect } from 'react';

function AnimatedBackground() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: null, y: null, radius: 180 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width, height;
    let particles = [];
    let animationFrameId;

    // ⚙️ CONFIGURATION OPTIMISÉE
    const CONFIG = {
      PARTICLE_COUNT: 95,           // Exactement 95 particules
      MAX_DISTANCE: 150,             // Distance de connexion
      PARTICLE_SPEED: 0.4,           // Vitesse modérée
      PARTICLE_SIZE_MIN: 1.5,        // Taille minimum
      PARTICLE_SIZE_MAX: 3,          // Taille maximum
      LINE_WIDTH: 1,                 // Épaisseur des lignes
      MOUSE_FORCE: 4,                // Force de répulsion
      FPS: 60                        // Frame rate cible
    };

    // 📏 Fonction de redimensionnement
    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    // 🔵 Classe Particule Optimisée
    class Particle {
      constructor() { 
        this.reset(); 
      }
      
      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * CONFIG.PARTICLE_SPEED;
        this.vy = (Math.random() - 0.5) * CONFIG.PARTICLE_SPEED;
        this.size = Math.random() * (CONFIG.PARTICLE_SIZE_MAX - CONFIG.PARTICLE_SIZE_MIN) + CONFIG.PARTICLE_SIZE_MIN;
        this.opacity = Math.random() * 0.4 + 0.6; // Entre 0.6 et 1
      }
      
      update() {
        // Mouvement
        this.x += this.vx;
        this.y += this.vy;
        
        // Rebond sur les bords
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Interaction avec la souris (sans effet visuel)
        if (mouseRef.current.x !== null) {
          const dx = mouseRef.current.x - this.x;
          const dy = mouseRef.current.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < mouseRef.current.radius) {
            const force = (mouseRef.current.radius - distance) / mouseRef.current.radius;
            const angle = Math.atan2(dy, dx);
            this.x -= Math.cos(angle) * force * CONFIG.MOUSE_FORCE;
            this.y -= Math.sin(angle) * force * CONFIG.MOUSE_FORCE;
          }
        }
      }
      
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(45, 212, 191, ${this.opacity})`;
        ctx.fill();
        
        // Effet de glow subtil
        ctx.shadowBlur = 8;
        ctx.shadowColor = `rgba(45, 212, 191, ${this.opacity * 0.5})`;
      }
    }

    // 🎨 Créer les particules
    function createParticles() {
      particles = [];
      for (let i = 0; i < CONFIG.PARTICLE_COUNT; i++) {
        particles.push(new Particle());
      }
    }

    // 🔗 Connecter les particules proches
    function connect() {
      ctx.shadowBlur = 0; // Reset shadow pour les lignes
      
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < CONFIG.MAX_DISTANCE) {
            const opacity = (1 - dist / CONFIG.MAX_DISTANCE) * 0.25;
            
            // Gradient pour les lignes
            const gradient = ctx.createLinearGradient(
              particles[a].x, particles[a].y,
              particles[b].x, particles[b].y
            );
            gradient.addColorStop(0, `rgba(45, 212, 191, ${opacity})`);
            gradient.addColorStop(0.5, `rgba(6, 182, 212, ${opacity * 1.2})`);
            gradient.addColorStop(1, `rgba(45, 212, 191, ${opacity})`);
            
            ctx.strokeStyle = gradient;
            ctx.lineWidth = CONFIG.LINE_WIDTH;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
    }

    // 🎬 Boucle d'animation optimisée
    let lastTime = 0;
    const fpsInterval = 1000 / CONFIG.FPS;

    function animate(currentTime) {
      animationFrameId = requestAnimationFrame(animate);
      
      // Limiter le frame rate
      const elapsed = currentTime - lastTime;
      if (elapsed < fpsInterval) return;
      lastTime = currentTime - (elapsed % fpsInterval);

      // Clear avec effet de traînée léger
      ctx.fillStyle = 'rgba(3, 7, 18, 0.15)';
      ctx.fillRect(0, 0, width, height);
      
      // ❌ GLOW DE LA SOURIS SUPPRIMÉ - la fonction drawMouseGlow() n'est plus appelée
      
      // Dessiner les particules
      particles.forEach(p => { 
        p.update(); 
        p.draw(); 
      });
      
      // Connecter les particules
      connect();
    }

    // 🖱️ Gestion des événements
    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };
    
    const handleMouseLeave = () => {
      mouseRef.current.x = null;
      mouseRef.current.y = null;
    };
    
    const handleTouchMove = (e) => {
      if (e.touches.length > 0) {
        mouseRef.current.x = e.touches[0].clientX;
        mouseRef.current.y = e.touches[0].clientY;
      }
    };
    
    const handleTouchEnd = () => {
      mouseRef.current.x = null;
      mouseRef.current.y = null;
    };

    const handleResize = () => {
      resize();
      createParticles();
    };

    // 🚀 Initialisation
    resize();
    createParticles();
    animate(0);

    // Event listeners
    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd);

    // 🧹 Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 -z-20 pointer-events-none"
      style={{ 
        background: "radial-gradient(ellipse at top, #1a2332 0%, #0f1419 50%, #030712 100%)",
        willChange: 'transform' // Optimisation GPU
      }}
    />
  );
}

export default AnimatedBackground;