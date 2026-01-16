import React from 'react';
import TiltedCard from '../components/TiltedCard';

const CARD_BASE = {
  containerHeight: 480,
  containerWidth: 346,
  imageHeight: 480,
  imageWidth: 346,
  rotateAmplitude: 12,
  scaleOnHover: 1.2
};

export default function CardSection({ phase, scenario, allowHover, cardScale, onContinueToVoting, isHost }) {
  const scaledRotate = CARD_BASE.rotateAmplitude * cardScale;

  return (
    <div
      className={phase === 'playing' ? 'inprogress-phase' : 'answers-phase'}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, width: '100%', maxWidth: '100%', overflow: 'visible' }}
    >
      <div
        style={{
          transform: `scale(${cardScale})`,
          transformOrigin: 'center center',
          transition: 'transform 720ms ease',
          maxWidth: '100%',
          display: 'flex',
          justifyContent: 'center'
        }}
      >
        <TiltedCard
          imageSrc={require('../assets/card.png')}
          altText="Scenario Card"
          captionText={scenario ? `Round ${scenario.round}` : 'Scenario'}
          containerHeight={`${CARD_BASE.containerHeight}px`}
          containerWidth={`${CARD_BASE.containerWidth}px`}
          imageHeight={`${CARD_BASE.imageHeight}px`}
          imageWidth={`${CARD_BASE.imageWidth}px`}
          rotateAmplitude={scaledRotate}
          scaleOnHover={allowHover ? CARD_BASE.scaleOnHover : 1}
          showMobileWarning={false}
          showTooltip={false}
          displayOverlayContent={true}
          overlayContent={
            <div style={{ fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif', padding: '12px' }}>
              <p style={{ margin: 0, fontSize: '28px', fontWeight: 700, lineHeight: '1.25', color: '#1a1a1a' }}>
                {scenario ? scenario.question : 'Waiting for scenario...'}
              </p>
            </div>
          }
        />
      </div>

      {phase === 'playing' && isHost && (
        <div className="glass-block no-hover" style={{ width: '100%', maxWidth: 400, alignItems: 'stretch', flex: 1 }}>
          <div style={{ textAlign: 'left' }} className="glass-block-desc">
            Discuss the scenario IRL. Host can continue when ready.
          </div>
          <button
            className="glass-input"
            onClick={onContinueToVoting}
            style={{ cursor: 'pointer', fontWeight: 600, fontSize: '1rem', padding: '12px 16px' }}
          >
            Continue to voting
          </button>
        </div>
      )}
    </div>
  );
}