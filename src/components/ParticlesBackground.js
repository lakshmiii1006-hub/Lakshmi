import Particles from "react-tsparticles";

const ParticlesBackground = () => {
  return (
    <Particles
      className="absolute top-0 left-0 w-full h-full -z-10"
      options={{
        background: { color: { value: "#0f172a" } },
        fpsLimit: 60,
        interactivity: {
          events: { onHover: { enable: true, mode: "repulse" } },
          modes: { repulse: { distance: 100, duration: 0.4 } }
        },
        particles: {
          color: { value: "#60a5fa" },
          links: { enable: true, color: "#60a5fa", distance: 120 },
          collisions: { enable: false },
          move: { direction: "none", enable: true, outModes: { default: "bounce" }, random: true, speed: 1, straight: false },
          number: { density: { enable: true, area: 800 }, value: 50 },
          opacity: { value: 0.5 },
          shape: { type: "circle" },
          size: { value: { min: 1, max: 4 } }
        },
        detectRetina: true
      }}
    />
  );
};

export default ParticlesBackground;
