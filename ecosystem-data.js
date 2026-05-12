// Ecosystem data configuration
const ecosystemData = {
    center: {
        id: 'afterlife',
        label: 'AFTERLIFE',
        sublabel: 'BUILDING WHAT\'S NEXT',
        color: '#6478ff',
        glowColor: 'rgba(100,120,255,0.5)',
        radius: 88
    },

    nodes: [
        {
            id: 'scanme',
            label: 'SCANME',
            sublabel: 'RESTAURANT TECH',
            angle: 0, // Top
            color: '#fb923c',
            glowColor: 'rgba(251,146,60,0.35)',
            description: ['Smart Ordering,', 'Reservations &', 'Restaurant Solutions'],
            icon: 'scan',
            customNodeRadius: 95, // Increased from 85
            customRadius: 210 // Slightly closer to center (was 220)
        },
        {
            id: 'autonomiq',
            label: 'AUTONOMIQ',
            sublabel: 'AI SOLUTIONS',
            angle: 70, // Moved back from 75° to increase distance
            color: '#38bdf8',
            glowColor: 'rgba(56,189,248,0.35)',
            description: ['AI-Powered Solutions', 'Driving Autonomous', 'Innovation'],
            icon: 'brain',
            customRadius: 420, // Custom radius - further from center
            customNodeRadius: 90 // Increased from 80
        },
        {
            id: 'workajos',
            label: 'WORKAJOS',
            sublabel: 'HR SOLUTIONS',
            angle: 110, // Moved back from 105° to increase distance
            color: '#2dd4bf',
            glowColor: 'rgba(45,212,191,0.35)',
            description: ['People. Growth.', 'Performance.', 'Redefined.'],
            icon: 'users',
            customRadius: 420, // Custom radius - further from center
            customNodeRadius: 90 // Increased from 80
        },
        {
            id: 'global-partnership',
            label: 'GLOBAL',
            sublabel: 'PARTNERSHIPS',
            angle: 180, // Bottom
            color: '#60a5fa',
            glowColor: 'rgba(96,165,250,0.3)',
            description: ['Strategic Alliances,', 'Global Impact'],
            icon: 'handshake',
            customNodeRadius: 95, // Increased from 85
            customRadius: 210 // Same distance as ScanMe (was 250)
        },
        {
            id: 'future-ventures',
            label: 'FUTURE',
            sublabel: 'VENTURES',
            angle: 250, // Moved back to previous position (was 260°)
            color: '#a78bfa',
            glowColor: 'rgba(167,139,250,0.3)',
            description: ['Exploring Tomorrow.', 'Building the Future.'],
            icon: 'rocket',
            customRadius: 420, // Custom radius - further from center
            customNodeRadius: 95 // Increased from 85
        },
        {
            id: 'ar-gaming',
            label: 'AR GAMING',
            sublabel: 'IMMERSIVE TECH',
            angle: 290, // Moved back to previous position (was 280°)
            color: '#f472b6',
            glowColor: 'rgba(244,114,182,0.3)',
            description: ['Immersive AR Experiences', '& Next-Gen Gaming'],
            icon: 'cube',
            customRadius: 420, // Custom radius - further from center
            customNodeRadius: 95 // Increased from 85
        }
    ],

    // Configuration
    config: {
        orbitRadius: 350, // Increased from 280 for wider spread
        nodeRadius: 65,
        centerRadius: 110, // Increased from 95 to make center node larger
        animationDuration: 2000,
        hoverScale: 1.1
    }
};

// SVG Icons as strings
const icons = {
    scan: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <rect x="3" y="3" width="5" height="5" rx="1"/>
        <rect x="16" y="3" width="5" height="5" rx="1"/>
        <rect x="3" y="16" width="5" height="5" rx="1"/>
        <path d="M21 16h-3a2 2 0 0 0-2 2v3"/>
        <path d="M21 21v.01"/>
        <path d="M12 7v3a2 2 0 0 1-2 2H7"/>
        <path d="M3 12h.01"/>
        <path d="M12 3h.01"/>
        <path d="M12 16v.01"/>
        <path d="M16 12h1"/>
        <path d="M21 12v.01"/>
        <path d="M12 21v-1"/>
    </svg>`,

    brain: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.44-4.66z"/>
        <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.44-4.66z"/>
    </svg>`,

    users: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>`,

    handshake: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="m11 17 2 2a1 1 0 1 0 3-3"/>
        <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/>
        <path d="m21 3 1 11h-2"/>
        <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/>
        <path d="M3 4h8"/>
    </svg>`,

    rocket: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/>
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
    </svg>`,

    cube: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
        <polyline points="3.29 7 12 12 20.71 7"/>
        <line x1="12" y1="22" x2="12" y2="12"/>
    </svg>`
};