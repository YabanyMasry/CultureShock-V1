import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import TiltedCard from '../components/TiltedCard';
import cardImage from '../assets/card.png';
import Prism from '../components/Prism';
import ColorBends from '../components/Colorbends';
import Waves from '../components/Waves';
import '../styles/glass.css';

export default function GameLobbyTesting() {
    const navigate = useNavigate();
    const [roomCode, setRoomCode] = useState('');
    const [activeBlock, setActiveBlock] = useState('D');
    const [inputCollapsed, setInputCollapsed] = useState(false);
    // REMOVE: inputRemoved
    // const [inputRemoved, setInputRemoved] = useState(false);
    const [cardScale, setCardScale] = useState(1);
    // NEW: phase state
    const [phase, setPhase] = useState('lobby');
    // ADD: lobby visibility + transition flag
    const [showLobby, setShowLobby] = useState(true);
    const [lobbyFading, setLobbyFading] = useState(false);
    // NEW: answers-phase transition + selection
    const [answersFading, setAnswersFading] = useState(false);
    const [selectedAnswerId, setSelectedAnswerId] = useState(null);

    // NEW: sync activeBlock with phase for smooth transitions
    useEffect(() => {
        if (phase === 'answers' || phase === 'results') {
            setActiveBlock('E');
        } else {
            setActiveBlock('D');
        }
    }, [phase]);

    const startGame = () => {
        // trigger fade-out
        setLobbyFading(true);
        // after fade duration remove lobby + switch phase
        setTimeout(() => {
            setShowLobby(false);
            setPhase('inProgress');
        }, 500); // match CSS timing
        // reset other states
        setInputCollapsed(false);
        // REMOVE: setInputRemoved(false);
        setRoomCode('');
        setCardScale(1);
        setActiveBlock('D'); // start with Activity Feed
        // reset selection/transition for answers->results
        setAnswersFading(false);
        setSelectedAnswerId(null);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (roomCode.trim()) {
            setInputCollapsed(true);
            setCardScale(1.3);
            setPhase('answers');     // go to answers
            setActiveBlock('E');     // show Submitted Answers panel
            // removed auto-timeout to results (now occurs on selection)
        }
    };

    // NEW: user selects an answer -> fade answers out, then show results
    const handleAnswerSelect = (id) => {
        if (phase !== 'answers' || answersFading) return;
        setSelectedAnswerId(id);
        setAnswersFading(true);
        setTimeout(() => {
            setPhase('results');
            setAnswersFading(false);
        }, 450); // match CSS timing
    };

    // NEW: Next round -> back to inProgress
    const nextRound = () => {
        setPhase('inProgress');
        setSelectedAnswerId(null);
        setAnswersFading(false);
        setInputCollapsed(false);
        // REMOVE: setInputRemoved(false);
        setRoomCode('');
        setCardScale(1);
        setActiveBlock('D');
    };

    const players = [
        { id: 1, name: 'Alice', ready: true },
        { id: 2, name: 'Ben', ready: false },
        { id: 3, name: 'Carla', ready: true },
        { id: 4, name: 'Diego', ready: false }
    ];

    const pageContainerStyle = {
        height: '100vh',
        display: 'flex',
        alignItems: 'stretch',
        justifyContent: 'center',
        backgroundColor: '#111214',
        color: '#e4e4e4',
        padding: 24,
        boxSizing: 'border-box',
        fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
        overflow: 'hidden'
    };

    // NEW: background wrapper
    const backgroundWrapperStyle = {
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none'
    };

    const gridStyle = {
        display: 'grid',
        gridTemplateColumns: '1fr 1.2fr 1fr',
        gap: 6,
        width: '100%',
        maxWidth: 1400,
        height: '100%',
        alignItems: 'stretch'
    };

    const panelStyle = {
        padding: 6,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        flex: 1,
        alignItems: 'center'
    };

    const swapBlocks = () => {
        setActiveBlock(prev => (prev === 'D' ? 'E' : 'D'));
    };

    const CARD_BASE = {
        containerHeight: 480,
        containerWidth: 346,
        imageHeight: 480,
        imageWidth: 346,
        rotateAmplitude: 12,
        scaleOnHover: 1.2
    };
    const scaledRotate = CARD_BASE.rotateAmplitude * cardScale;

    return (
        <div style={pageContainerStyle}>

            {/* Background */}
            <div style={backgroundWrapperStyle}>
                <ColorBends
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
                />
                {/* You can layer more effects:
                <Waves style={{ position: 'absolute', inset: 0 }} />
                <Prism style={{ position: 'absolute', inset: 0 }} />
                */}
            </div>

            {/* Main Content */}
            <div style={gridStyle}>

                {/* Left Column: Players */}
                <div style={panelStyle}>
                    <div className="glass-block no-hover" style={{ alignItems: 'stretch' }}>
                        <strong style={{ marginBottom: 8 }}>Players</strong>
                        <ul className="player-list">
                            {players.map(p => (
                                <li
                                    key={p.id}
                                    className="player-item glass-block no-hover"
                                >
                                    <div className="player-avatar" aria-hidden="true">
                                        {p.name.split(' ').map(s => s[0]).join('').slice(0, 2)}
                                    </div>
                                    <div className="player-name">{p.name}</div>
                                    <span
                                        role="status"
                                        aria-label={p.ready ? 'Ready' : 'Not ready'}
                                        title={p.ready ? 'Ready' : 'Not ready'}
                                        className={`player-status ${p.ready ? 'ready' : 'not-ready'}`}
                                    />
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Middle Column */}
                <div style={{ ...panelStyle, justifyContent: 'center', position: 'relative' }}>

                    {/* Lobby (fades out) */}
                    {showLobby && (
                        <div
                            className={`glass-block no-hover lobby-block ${lobbyFading ? 'fade-out' : ''}`}
                            style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'stretch', flex: 1, padding: 16 }}
                        >
                            <div style={{ justifySelf: 'end', alignSelf: 'center' }}>
                                <button className="glass-input" onClick={startGame}>Start Game</button>
                            </div>
                        </div>
                    )}

                    {/* In Progress / Answers (center) */}
                    {(phase === 'inProgress' || phase === 'answers') && (
                        <div className={phase === 'inProgress'
                            ? 'inprogress-phase'
                            : `answers-phase ${answersFading ? 'fade-out' : ''}`
                        }>
                            <div
                                style={{
                                    transform: `scale(${cardScale})`,
                                    transformOrigin: 'center',
                                    transition: 'transform 720ms ease'
                                }}
                            >
                                <TiltedCard
                                    imageSrc={cardImage}
                                    altText="Scenario Card"
                                    captionText="Kendrick Lamar - GNX"
                                    containerHeight={`${CARD_BASE.containerHeight}px`}
                                    containerWidth={`${CARD_BASE.containerWidth}px`}
                                    imageHeight={`${CARD_BASE.imageHeight}px`}
                                    imageWidth={`${CARD_BASE.imageWidth}px`}
                                    rotateAmplitude={scaledRotate}
                                    scaleOnHover={phase === 'inProgress' ? CARD_BASE.scaleOnHover : 1}
                                    showMobileWarning={false}
                                    showTooltip={false}
                                    displayOverlayContent={true}
                                    overlayContent={
                                        <div style={{ fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif', padding: '12px' }}>
                                            <p style={{
                                                margin: 0,
                                                fontSize: '32px',
                                                fontWeight: 700,
                                                lineHeight: '1.2',
                                                color: '#1a1a1a'
                                            }}>
                                                You're in a team meeting. Your manager shares a project idea, but you spot a major flaw. What do you do?
                                            </p>
                                        </div>
                                    }
                                />
                            </div>
                            {/* Simplified: always render, just collapse smoothly */}
                            <div
                                className={`glass-block no-hover glass-block--collapsible ${inputCollapsed ? 'collapsed' : ''}`}
                                aria-hidden={inputCollapsed}
                                style={{ width: '100%', alignItems: 'stretch', flex: 1 }}
                            >
                                <form
                                    onSubmit={handleSubmit}
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'row',
                                        alignItems: 'stretch',
                                        gap: '8px',
                                        width: '100%',
                                        flex: 1,             // allow form to grow
                                        minHeight: '50px'        // or whatever height you want
                                    }}
                                >
                                    <textarea
                                        className="glass-input full-area"
                                        value={roomCode}
                                        onChange={e => setRoomCode(e.target.value)}
                                        placeholder="Type here..."
                                        aria-label="Scenario response input"
                                        style={{ flex: 1, resize: 'none' }}
                                        disabled={inputCollapsed}
                                    />
                                    <button
                                        type="submit"
                                        className="glass-input"
                                        style={{
                                            flex: '0 0 140px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            alignSelf: 'stretch' // replaces height: 100%
                                        }}
                                        disabled={inputCollapsed || !roomCode.trim()}
                                    >
                                        Submit
                                    </button>
                                </form>
                            </div>
                        </div>
                    )}

                    {/* Results Phase */}
                    {phase === 'results' && (
                        <div className="results-phase" style={{ width: '100%', height: '100%', display: 'flex' }}>
                            <div className="glass-block no-hover" style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'stretch', flex: 1, padding: 16 }}>

                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 }}>
                                    <strong>Winner</strong>
                                </div>
                                <div style={{ display: 'flex', gap: 12, alignItems: 'center', width: '100%', textAlign: 'left' }}>
                                    <div className="player-avatar" aria-hidden="true">AL</div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                        <div>
                                            <div style={{ fontWeight: 700, letterSpacing: '-0.01em' }}>Alice</div>
                                            <div className="glass-block-desc">Score: 12 pts</div>
                                        </div>
                                        <span
                                            aria-hidden="true"
                                            style={{
                                                marginLeft: 6,
                                                padding: '4px 10px',
                                                fontSize: 12,
                                                borderRadius: 999,
                                                background: 'rgba(255,255,255,0.06)',
                                                border: '1px solid rgba(255,255,255,0.08)'
                                            }}
                                        >
                                            Winner
                                        </span>
                                    </div>
                                </div>
                                <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', margin: '8px 0' }} />
                                <div
                                    style={{
                                        textAlign: 'left',
                                        padding: '14px 16px',
                                        borderRadius: 14,
                                        background: 'linear-gradient(135deg, rgba(138,92,255,0.18) 0%, rgba(0,255,209,0.12) 100%)',
                                        boxShadow: '0 1px 0 0 rgba(255,255,255,0.06) inset, 0 24px 48px -28px rgba(0,0,0,0.5)'
                                    }}
                                >
                                    <span
                                        style={{
                                            display: 'inline-block',
                                            marginBottom: 8,
                                            padding: '2px 10px',
                                            fontSize: 12,
                                            letterSpacing: '0.02em',
                                            borderRadius: 999,
                                            background: 'rgba(17,17,17,0.35)',
                                            border: '1px solid rgba(255,255,255,0.10)'
                                        }}
                                    >
                                        Cultural Dimension
                                    </span>
                                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                                        <span
                                            aria-hidden="true"
                                            style={{
                                                width: 8,
                                                height: 36,
                                                borderRadius: 6,
                                                background: 'linear-gradient(180deg, #8a5cff 0%, #00ffd1 100%)',
                                                boxShadow: '0 0 0 1px rgba(255,255,255,0.06) inset'
                                            }}
                                        />
                                        <div>
                                            <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.01em' }}>Power Distance</div>
                                            <div className="glass-block-desc" style={{ marginTop: 4, lineHeight: 1.6 }}>
                                                In high Power Distance cultures, people respect hierarchy and may avoid challenging authority. In low Power Distance cultures, people value open dialogue and direct feedback.
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div style={{ textAlign: 'left' }}>
                                    <div style={{ fontWeight: 600, opacity: 0.9, margin: '10px 0 6px' }}>Winning Answer</div>
                                    <div
                                        style={{
                                            position: 'relative',
                                            padding: '12px 14px 12px 18px',
                                            borderRadius: 12,
                                            background: 'rgba(255,255,255,0.04)',
                                            border: '1px solid rgba(255,255,255,0.08)',
                                            boxShadow: '0 12px 28px -18px rgba(0,0,0,0.6)'
                                        }}
                                    >
                                        <span
                                            aria-hidden="true"
                                            style={{
                                                position: 'absolute',
                                                left: 0,
                                                top: 10,
                                                bottom: 10,
                                                width: 4,
                                                borderRadius: 4,
                                                background: 'linear-gradient(180deg, #8a5cff, #00ffd1)'
                                            }}
                                        />
                                        <p className="glass-block-desc" style={{ margin: 0, fontSize: 16, lineHeight: 1.6 }}>
                                            "Ask clarifying questions so the flaw surfaces naturally."
                                        </p>
                                    </div>
                                </div>

                                {/* Bottom CTA */}
                                <div style={{ marginTop: 'auto' }}>
                                    <button className="glass-input" onClick={nextRound}>Next round</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Column: Swap Zone */}
                <div style={panelStyle}>
                    <div className="swap-panel">
                        <div
                            className={`glass-block no-hover glass-block--interactive glass-block--collapsible ${activeBlock !== 'D' ? 'collapsed' : ''}`}
                            tabIndex={0}
                            onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && swapBlocks()}
                            aria-hidden={activeBlock !== 'D'}
                            aria-expanded={activeBlock === 'D'}
                        >
                            <strong>Activity Feed</strong>
                            <ul className="activity-feed" aria-label="Recent lobby activity">
                                <li className="activity-item join">
                                    <span className="activity-label">Player Joined:</span> Alice joined the lobby
                                </li>
                                <li className="activity-item join">
                                    <span className="activity-label">Player Joined:</span> Ben joined the lobby
                                </li>
                                <li className="activity-item answer">
                                    <span className="activity-label">Answer Submitted:</span> Carla answered the scenario
                                </li>
                                <li className="activity-item vote">
                                    <span className="activity-label">Vote Cast:</span> Diego voted on Carla's answer
                                </li>
                                <li className="activity-item answer">
                                    <span className="activity-label">Answer Submitted:</span> Alice answered the scenario
                                </li>
                            </ul>
                        </div>
                        <div
                            className={`glass-block no-hover glass-block--interactive glass-block--collapsible ${activeBlock !== 'E' ? 'collapsed' : ''}`}
                            tabIndex={0}
                            onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && swapBlocks()}
                            aria-hidden={activeBlock !== 'E'}
                            aria-expanded={activeBlock === 'E'}
                        >
                            <strong>Submitted Answers</strong>
                            <ol className="answers-list" aria-label="Players' answers">
                                <li
                                    className={`answer-item selectable ${selectedAnswerId === 1 ? 'selected' : ''}`}
                                    role="button"
                                    tabIndex={0}
                                    onClick={() => handleAnswerSelect(1)}
                                    onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && handleAnswerSelect(1)}
                                >
                                    <div className="answer-player">Carla</div>
                                    <div className="answer-text">"I’d point out the flaw respectfully and propose an alternative."</div>
                                    <div className="answer-meta">Votes: 2</div>
                                </li>
                                <li
                                    className={`answer-item selectable ${selectedAnswerId === 2 ? 'selected' : ''}`}
                                    role="button"
                                    tabIndex={0}
                                    onClick={() => handleAnswerSelect(2)}
                                    onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && handleAnswerSelect(2)}
                                >
                                    <div className="answer-player">Alice</div>
                                    <div className="answer-text">"Ask clarifying questions so the flaw surfaces naturally."</div>
                                    <div className="answer-meta">Votes: 4</div>
                                </li>
                                <li
                                    className={`answer-item selectable ${selectedAnswerId === 3 ? 'selected' : ''}`}
                                    role="button"
                                    tabIndex={0}
                                    onClick={() => handleAnswerSelect(3)}
                                    onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && handleAnswerSelect(3)}
                                >
                                    <div className="answer-player">Ben</div>
                                    <div className="answer-text">"Let it proceed; learning comes from iteration."</div>
                                    <div className="answer-meta">Votes: 1</div>
                                </li>
                                <li
                                    className={`answer-item selectable ${selectedAnswerId === 4 ? 'selected' : ''}`}
                                    role="button"
                                    tabIndex={0}
                                    onClick={() => handleAnswerSelect(4)}
                                    onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && handleAnswerSelect(4)}
                                >
                                    <div className="answer-player">Diego</div>
                                    <div className="answer-text">"DM the manager after to avoid derailing the meeting."</div>
                                    <div className="answer-meta">Votes: 3</div>
                                </li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}