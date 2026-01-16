import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import './TiltedCard.css';

const springValues = {
  damping: 30,
  stiffness: 100,
  mass: 2
};

export default function TiltedCard({
  imageSrc,
  altText = 'Tilted card image',
  captionText = '',
  containerHeight = '300px',
  containerWidth = '100%',
  imageHeight = '300px',
  imageWidth = '300px',
  scaleOnHover = 1.1,
  rotateAmplitude = 14,
  showMobileWarning = true,
  showTooltip = true,
  overlayContent = null,
  displayOverlayContent = false
}) {
  const ref = useRef(null);
  const holoRef = useRef(null);
  const behindRef = useRef(null); // NEW

  const x = useMotionValue();
  const y = useMotionValue();
  const rotateX = useSpring(useMotionValue(0), springValues);
  const rotateY = useSpring(useMotionValue(0), springValues);
  const scale = useSpring(1, springValues);
  const opacity = useSpring(0);
  const rotateFigcaption = useSpring(0, {
    stiffness: 350,
    damping: 30,
    mass: 1
  });
  const holoOpacity = useSpring(0, springValues);
  const behindOpacity = useSpring(0, springValues); // NEW

  const [lastY, setLastY] = useState(0);

  function handleMouse(e) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const insideX = e.clientX - rect.left;
    const insideY = e.clientY - rect.top;
    const offsetX = insideX - rect.width / 2;
    const offsetY = insideY - rect.height / 2;
    const rotationX = (offsetY / (rect.height / 2)) * -rotateAmplitude;
    const rotationY = (offsetX / (rect.width / 2)) * rotateAmplitude;
    rotateX.set(rotationX);
    rotateY.set(rotationY);
    x.set(insideX);
    y.set(insideY);
    const velocityY = offsetY - lastY;
    rotateFigcaption.set(-velocityY * 0.6);
    setLastY(offsetY);

    // Update holo focal point (%)
    const px = (insideX / rect.width) * 100;
    const py = (insideY / rect.height) * 100;
    if (holoRef.current) {
      holoRef.current.style.setProperty('--px', `${px}%`);
      holoRef.current.style.setProperty('--py', `${py}%`);
    }

    // Update behind-glow focal point (px)
    if (behindRef.current) {
      behindRef.current.style.setProperty('--pointer-x', `${insideX}px`);
      behindRef.current.style.setProperty('--pointer-y', `${insideY}px`);
    }
  }

  function handleMouseEnter() {
    scale.set(scaleOnHover);
    opacity.set(1);
    // Slight holographic shine on hover (reduced if overlay is visible)
    holoOpacity.set(displayOverlayContent ? 0.3 : 0.4);
    // Behind glow on hover
    behindOpacity.set(0.55);
  }

  function handleMouseLeave() {
    opacity.set(0);
    scale.set(1);
    rotateX.set(0);
    rotateY.set(0);
    rotateFigcaption.set(0);
    holoOpacity.set(0);
    behindOpacity.set(0);
    // Reset focal points to center
    if (holoRef.current) {
      holoRef.current.style.setProperty('--px', '50%');
      holoRef.current.style.setProperty('--py', '50%');
    }
    if (behindRef.current) {
      behindRef.current.style.setProperty('--pointer-x', '50%');
      behindRef.current.style.setProperty('--pointer-y', '50%');
    }
  }

  return (
    <figure
      ref={ref}
      className="tilted-card-figure"
      style={{
        height: containerHeight,
        width: containerWidth
      }}
      onMouseMove={handleMouse}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {showMobileWarning && (
        <div className="tilted-card-mobile-alert">This effect is not optimized for mobile. Check on desktop.</div>
      )}

      <motion.div
        className="tilted-card-inner"
        style={{
          width: imageWidth,
          height: imageHeight,
          rotateX,
          rotateY,
          scale
        }}
      >
        {/* Behind glow (below the image) */}
        <motion.div
          ref={behindRef}
          className="tilted-card-behind"
          style={{ opacity: behindOpacity }}
        />

        <motion.img
          src={imageSrc}
          alt={altText}
          className="tilted-card-img"
          style={{
            width: imageWidth,
            height: imageHeight
          }}
        />
        {/* Holographic layer (above image, below overlay) */}
        <motion.div
          ref={holoRef}
          className="tilted-card-holo"
          style={{ opacity: holoOpacity }}
        />
        {displayOverlayContent && overlayContent && (
          <div className="tilted-card-overlay">
            {overlayContent}
          </div>
        )}
      </motion.div>

      {showTooltip && (
        <motion.figcaption
          className="tilted-card-caption"
          style={{ x, y, opacity, rotate: rotateFigcaption }}
        >
          {captionText}
        </motion.figcaption>
      )}
    </figure>
  );
}
