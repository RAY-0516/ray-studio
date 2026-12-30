import { useEffect, useState } from 'react';
import Galaxy from '../bgs/Galaxy/Galaxy.jsx';
import Particles from '../bgs/Particles/Particles.jsx';

// 低配/窄屏降级：像素密度封顶 + 减少层数与粒子数
function readProfile() {
  const w = window.innerWidth;
  const cores = navigator.hardwareConcurrency || 8;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = w < 480;
  const weak = cores <= 4;
  return {
    reduced,
    dpr: Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.5),
    layers: small || weak ? 1 : 3,
    particles: small ? 40 : weak ? 50 : 70,
  };
}

export default function Sky() {
  const [profile, setProfile] = useState(readProfile);

  useEffect(() => {
    let timer = 0;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setProfile(readProfile()), 300);
    };
    window.addEventListener('resize', onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div className="sky">
      <Galaxy
        starColors={['#FFE9C7', '#FFC58A', '#FF9A76', '#C9A6FF']}
        density={0.7}
        starSpeed={0.5}
        speed={0.7}
        starSize={1}
        saturation={0.15}
        glowIntensity={0.22}
        twinkleIntensity={0.3}
        rotationSpeed={0.1}
        disableAnimation={profile.reduced}
        layers={profile.layers}
        dpr={profile.dpr}
        transparent
        mouseInteraction
        mouseRepulsion
        intro
      />
      <Particles
        particleCount={profile.particles}
        particleColors={['#FFE9C7', '#FFCE9B', '#FFB4A2']}
        particleBaseSize={140}
        sizeRandomness={1.6}
        particleSpread={7}
        speed={0.08}
        alphaParticles
        glow={0.6}
        twinkle={0.6}
        depthOfField={0.35}
        hoverEffect="parallax"
        opacity={0.9}
        pixelRatio={profile.dpr}
        paused={profile.reduced}
        intro
      />
    </div>
  );
}
