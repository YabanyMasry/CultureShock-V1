import React, { useState } from 'react';
import Stepper, { Step } from '../components/Stepper';
import Prism from '../components/Prism';


export default function CreateRoom() {
    const [name, setName] = useState('');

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

    const backgroundWrapperStyle = {
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none'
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

                <Stepper
                    initialStep={1}
                    onStepChange={(step) => {
                        console.log(step);
                    }}
                    onFinalStepCompleted={() => console.log("All steps completed!")}
                    backButtonText="Previous"
                    nextButtonText="Next"
                >


                    <Step>
                        <h2>How about an input?</h2>
                        <input
                            className="glass-input"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your name?"
                        />
                    </Step>
                </Stepper>
            </div>

        </div>
    );
}