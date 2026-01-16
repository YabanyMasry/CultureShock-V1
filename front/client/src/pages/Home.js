import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import socket from '../socket/socketManager';
import CircularText from '../components/CircularText';
import ColorBends from '../components/Colorbends';
import Prism from '../components/Prism';
import LiquidEther from '../components/LiquidEther';
import Aurora from '../components/Aurora';
import Plasma from '../components/Plasma';
import Waves from '../components/Waves';
import Squares from '../components/Squares';
import LightRays from '../components/LightRays';
import PixelBlast from '../components/PixelBlast';
import GradientBlinds from '../components/GradientBlinds';
import TargetCursor from '../components/TargetCursor';
import TextType from '../components/TextType';
import GlassSurface from '../components/GlassSurface';
import Stepper, { Step } from '../components/Stepper';
import logo from '../assets/logo.png';


export default function Home() {
  const pageContainerStyle = {
    position: 'relative',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#111214',
    color: '#e4e4e4ff',
    overflow: 'hidden'
  };

  const backgroundWrapperStyle = {
    position: 'absolute',
    inset: 0,
    zIndex: 0,
    pointerEvents: 'none'
  };

  const foregroundStyle = {
    position: 'relative',
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',     // center children horizontally
    justifyContent: 'center', // center children vertically
    textAlign: 'center',
    gap: 18,
    width: '100%',
    maxWidth: 960,
    minHeight: '100vh'        // ensure vertical centering space
  };

  const logoContainerStyle = {
    position: 'relative',
    width: 320,      // scaled up
    height: 320,     // scaled up
    marginBottom: 20,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  };

  const logoOverlayStyle = {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: 'none'
  };

  const buttonRowStyle = {
    display: 'flex',
    gap: 20,               // increased gap so buttons aren't too close
    marginTop: 12,
    alignItems: 'center',
    justifyContent: 'center'
  };

  const actionButtonStyle = {
    width: '220px',
    height: '68px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#e4e4e4ff',
    fontSize: 24,
    fontWeight: 400,
    fontFamily: "'Figtree', sans-serif", // Use Figtree here
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    userSelect: 'none'
  };

  const sloganStyle = {
    fontSize: 40,
    fontWeight: 800,
    fontFamily: "'Inter', sans-serif",
    color: '#e4e4e4ff',
    marginBottom: 0
  };

  const heroInlineRowStyle = {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'center',
    gap: 12,
    flexWrap: 'wrap'
  };

  const circularTextStyle = {
    width: 280,   // larger circular text
    height: 280,
    display: 'block'
  };


  const [hoveredId, setHoveredId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showStepper, setShowStepper] = useState(false);
  const [name, setName] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [hasEmittedJoin, setHasEmittedJoin] = useState(false);
  const navigate = useNavigate();

  // Single connect on mount
  React.useEffect(() => {
    if (!socket.connected) {
      try { socket.connect(); } catch {}
    }
  }, []);

  const handleCreate = () => {
    setShowForm(true);
  };

  const handleJoin = () => {
    setShowStepper(true);
  };



  return (
    <div style={pageContainerStyle}>

      <div style={backgroundWrapperStyle}>

        {/* <ColorBends
          colors={['#7a1a5fff', '#2a0095ff', '#6b1919ff']}
          rotation={80}
          speed={1}
          scale={1.2}
          frequency={1}
          warpStrength={1}
          mouseInfluence={1}
          parallax={0.6}
          noise={0.1}
          transparent
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        /> */}

        <Prism
          animationType="3drotate"
          timeScale={0.5}
          height={2}
          baseWidth={3}
          scale={3.2}
          hueShift={0}
          colorFrequency={1}
          noise={0.1}
          glow={1}
        />

        {/* <LiquidEther
          colors={['#5227FF', '#FF9FFC', '#B19EEF']}
          mouseForce={20}
          cursorSize={100}
          isViscous={false}
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo={true}
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        /> */}

        {/* <Aurora
          colorStops={["#3A29FF", "#FF94B4", "#FF3232"]}
          blend={0.5}
          amplitude={1.0}
          speed={0.5}
        /> */}

        {/* <Plasma
          color="#1c1538ff"
          speed={2}
          direction="reverse"
          scale={1.3}
          opacity={1}
          mouseInteractive={true}
        /> */}

        {/* <Waves
          lineColor="#d7d7d7ff"
          backgroundColor="rgba(19, 19, 19, 1)"
          waveSpeedX={0.02}
          waveSpeedY={0.01}
          waveAmpX={40}
          waveAmpY={20}
          friction={0.9}
          tension={0.01}
          maxCursorMove={120}
          xGap={12}
          yGap={36}
        /> */}

        {/* <Squares
          speed={0.5}
          squareSize={40}
          direction='down' // up, down, left, right, diagonal
          borderColor='#ecececff'
          hoverFillColor='#140024ff'
        /> */}

        {/* <LightRays
          raysOrigin="bottom-center"
          raysColor="#ffffff"
          raysSpeed={1.5}
          lightSpread={0.3}
          rayLength={2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
          className="custom-rays"
        /> */}

        {/* <PixelBlast
          variant="circle"
          pixelSize={6}
          color="#ffffffff"
          patternScale={3}
          patternDensity={1.2}
          pixelSizeJitter={0.5}
          enableRipples
          rippleSpeed={0.4}
          rippleThickness={0.12}
          rippleIntensityScale={1.5}
          liquid
          liquidStrength={0.12}
          liquidRadius={1.2}
          liquidWobbleSpeed={5}
          speed={0.6}
          edgeFade={0.25}
          transparent
        /> */}

        {/* 
        <GradientBlinds
          gradientColors={['#FF9FFC', '#5227FF']}
          angle={0}
          noise={0.3}
          blindCount={12}
          blindMinWidth={50}
          spotlightRadius={0.5}
          spotlightSoftness={1}
          spotlightOpacity={1}
          mouseDampening={1}
          distortAmount={0}
          shineDirection="left"
          mixBlendMode="lighten"
        /> */}

      </div>


      <div style={foregroundStyle}>

        {!showForm && !showStepper && (
          <>

            <TargetCursor spinDuration={4} hideDefaultCursor={true} parallaxOn={true} />

            <div style={logoContainerStyle} className="cursor-target">
              <CircularText
                text="SHOCK*CULTURE*"
                onHover="pause"
                spinDuration={20}
                className="custom-class"
                style={circularTextStyle}
              />
              <div style={logoOverlayStyle}>
                {/* Use the logo image as a mask so we can color it exactly #e4e4e4ff */}
                <div
                  aria-label="Logo"
                  style={{
                    width: 190,
                    height: 190,
                    backgroundColor: '#eeeeeeff',
                    WebkitMaskImage: `url(${logo})`,
                    maskImage: `url(${logo})`,
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                    WebkitMaskPosition: 'center',
                    maskPosition: 'center',
                    WebkitMaskSize: 'contain',
                    maskSize: 'contain',
                    opacity: 1
                  }}
                />
              </div>
            </div>

            <div style={heroInlineRowStyle}>
              <div style={sloganStyle}>Explore. Exchange.</div>
              <TextType
                style={sloganStyle}
                text={["Learn.", "Laugh.", "Connect.", "Evolve."]}
                typingSpeed={75}
                pauseDuration={1500}
                showCursor={true}
                cursorCharacter="_"
              />
            </div>

            <div style={buttonRowStyle}>
              <GlassSurface
                width={200}
                height={60}
                borderRadius={50}
                className="cursor-target"
                saturation={hoveredId === 'create' ? 2 : 1}
                displace={hoveredId === 'create' ? 2 : 0.5}
                distortionScale={-180}
                redOffset={0}
                greenOffset={10}
                blueOffset={20}
                onMouseEnter={() => setHoveredId('create')}
                onMouseLeave={() => setHoveredId(null)}
              >
                <button
                  style={actionButtonStyle}
                  onClick={handleCreate}
                  onMouseEnter={() => setHoveredId('create')}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  Create Game
                </button>
              </GlassSurface>

              <GlassSurface
                width={200}
                height={60}
                borderRadius={50}
                borderWidth={0.2}
                opacity={1}
                className="cursor-target"
                saturation={hoveredId === 'join' ? 2 : 1}
                displace={hoveredId === 'join' ? 2 : 0.5}
                distortionScale={-180}
                redOffset={0}
                greenOffset={10}
                blueOffset={20}
                onMouseEnter={() => setHoveredId('join')}
                onMouseLeave={() => setHoveredId(null)}
              >
                <button
                  style={actionButtonStyle}
                  onClick={handleJoin}
                  onMouseEnter={() => setHoveredId('join')}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  Join Room
                </button>
              </GlassSurface>
            </div>
          </>
        )}

        {showForm && (
          <form
            className="glass-form-container"
            onSubmit={(e) => {
              e.preventDefault();
              const playerName = name.trim();
              if (!playerName) return;

              sessionStorage.setItem('playerName', playerName);
              sessionStorage.removeItem('createdRoom');

              socket.once('ROOM_CREATED', (payload) => {
                const rc = payload?.roomCode?.toUpperCase();
                if (rc) navigate(`/game/${rc}`);
              });

              try {
                socket.emit('CREATE_ROOM', { name: playerName });
              } catch (err) {
                console.error('Emit error:', err);
              }
            }}
          >
            <h2>Enter Details</h2>
            <p>
              Provide a display name to continue.
            </p>
            <input
              className="glass-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name?"
              required
            />
            <div className="form-buttons">
              <button
                type="button"
                className="back-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="next-button"
                disabled={!name.trim()}
              >
                Continue
              </button>
            </div>
          </form>
        )}

        {showStepper && (
          <Stepper
            initialStep={1}
            onStepChange={(step) => {
              console.log('Current step:', step);
            }}
            onFinalStepCompleted={() => {
              const playerName = name.trim();
              const code = roomCode.trim().toUpperCase();
              if (!playerName || !code) return;

              sessionStorage.setItem('playerName', playerName);
              sessionStorage.removeItem('createdRoom');

              if (hasEmittedJoin) return; // guard
              setHasEmittedJoin(true);

              let navigated = false;
              const go = () => {
                if (!navigated) {
                  navigated = true;
                  navigate(`/game/${code}`);
                }
              };

              socket.once('JOINED_ROOM', (payload) => {
                if (payload?.roomCode?.toUpperCase() === code) go();
              });
              socket.once('ALREADY_JOINED', (payload) => {
                if (payload?.roomCode?.toUpperCase() === code) go();
              });
              socket.once('JOIN_ERROR', (msg) => {
                console.error('Join error:', msg);
                setHasEmittedJoin(false); // allow retry
              });

              try {
                socket.emit('JOIN_ROOM', { roomCode: code, name: playerName });
              } catch (err) {
                console.error('Emit error:', err);
                setHasEmittedJoin(false);
              }

              // Fallback
              setTimeout(go, 2000);
            }}
            onCancel={() => setShowStepper(false)}
            validateStep={(step) => {
              if (step === 1) return name.trim() !== '';
              if (step === 2) return roomCode.trim() !== '';
              return true;
            }}
            backButtonText="Back"
            nextButtonText="Next"
            cancelButtonText="Cancel"
          >
            <Step>
              <h2>Enter Your Name</h2>
              <p>Provide a display name to join the room.</p>
              <input
                className="glass-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name?"
              />
            </Step>
            <Step>
              <h2>Enter Room Code</h2>
              <p>Enter the code for the room you want to join.</p>
              <input
                className="glass-input"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                placeholder="Room code"
              />
            </Step>
          </Stepper>
        )}
      </div>
    </div>
  );
}