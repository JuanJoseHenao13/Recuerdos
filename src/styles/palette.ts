// 🎨 PALETA DE COLORES PREMIUM - "ESTEROIDES VISUALES"

export const PREMIUM_COLORS = {
  // 🌈 GRADIENTES PRINCIPALES - Vibrantes y modernos
  gradients: {
    primary: {
      sunset: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #fda085 100%)',
      aurora: 'linear-gradient(135deg, #00d2ff 0%, #3a7bd5 25%, #00d2ff 50%, #928dab 75%, #fc466b 100%)',
      galaxy: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #c471f5 75%, #fa71cd 100%)',
      ocean: 'linear-gradient(135deg, #2E3192 0%, #1BFFFF 50%, #2E3192 100%)',
      fire: 'linear-gradient(135deg, #ff0844 0%, #ffb199 25%, #ffeb3b 50%, #ff0844 75%, #ffb199 100%)',
      forest: 'linear-gradient(135deg, #134e5e 0%, #71b280 50%, #134e5e 100%)',
      candy: 'linear-gradient(135deg, #ff6ec7 0%, #c73e1d 25%, #ffb88c 50%, #ff6ec7 75%, #c73e1d 100%)',
      neon: 'linear-gradient(135deg, #f953c6 0%, #b91d73 25%, #ee0979 50%, #ff6a00 75%, #f953c6 100%)'
    },
    secondary: {
      midnight: 'linear-gradient(135deg, #232526 0%, #414345 50%, #232526 100%)',
      pearl: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 25%, #e9ecef 50%, #f8f9fa 75%, #ffffff 100%)',
      steel: 'linear-gradient(135deg, #434343 0%, #000000 50%, #434343 100%)',
      gold: 'linear-gradient(135deg, #FFD700 0%, #FFA500 25%, #FF8C00 50%, #FFD700 75%, #FFA500 100%)'
    },
    accents: {
      electric: 'linear-gradient(45deg, #00f260 0%, #0575e6 100%)',
      tropical: 'linear-gradient(45deg, #f093fb 0%, #f5576c 100%)',
      cosmic: 'linear-gradient(45deg, #4facfe 0%, #00f2fe 100%)',
      sunset2: 'linear-gradient(45deg, #fa709a 0%, #fee140 100%)'
    }
  },

  // 🎨 COLORES SÓLIDOS - Vibrantes y saturados
  solids: {
    primary: {
      electricBlue: '#00d2ff',
      hotPink: '#ff0844',
      vibrantPurple: '#c471f5',
      neonGreen: '#00ff88',
      sunsetOrange: '#ffb347',
      cosmicPink: '#ff6ec7',
      electricYellow: '#ffeb3b',
      deepViolet: '#764ba2'
    },
    secondary: {
      midnightBlue: '#2E3192',
      charcoal: '#232526',
      platinum: '#e5e5e5',
      roseGold: '#e8b4b8'
    },
    neon: {
      neonCyan: '#00ffff',
      neonMagenta: '#ff00ff',
      neonYellow: '#ffff00',
      neonGreen: '#00ff00',
      neonOrange: '#ff8800',
      neonPink: '#ff69b4'
    }
  },

  // ✨ EFECTOS VISUALES
  effects: {
    shadows: {
      neon: '0 0 20px rgba(0, 210, 255, 0.5), 0 0 40px rgba(0, 210, 255, 0.3)',
      glow: '0 0 30px rgba(255, 8, 68, 0.4), 0 0 60px rgba(255, 8, 68, 0.2)',
      soft: '0 10px 40px rgba(0, 0, 0, 0.1)',
      hard: '0 20px 60px rgba(0, 0, 0, 0.15)',
      colored: '0 0 30px rgba(196, 113, 245, 0.4), 0 0 60px rgba(196, 113, 245, 0.2)'
    },
    borders: {
      neon: '2px solid transparent, 2px solid #00d2ff',
      gradient: '2px solid transparent',
      animated: '2px solid transparent'
    }
  },

  // 🌟 BACKGROUNDS ESPECTACULARES
  backgrounds: {
    animated: {
      particles: 'radial-gradient(circle at 20% 80%, #ff0844 0%, transparent 50%), radial-gradient(circle at 80% 20%, #00d2ff 0%, transparent 50%), radial-gradient(circle at 40% 40%, #c471f5 0%, transparent 50%)',
      waves: 'linear-gradient(45deg, #667eea 25%, transparent 25%), linear-gradient(-45deg, #764ba2 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #f093fb 75%), linear-gradient(-45deg, transparent 75%, #f5576c 75%)',
      mesh: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #fda085 100%)',
      dots: 'radial-gradient(circle, #ffffff 1px, transparent 1px), radial-gradient(circle, #ffffff 1px, transparent 1px)',
      hexagon: 'linear-gradient(30deg, #ff0844 12%, transparent 12.5%, transparent 87%, #ff0844 87.5%, #ff0844), linear-gradient(150deg, #00d2ff 12%, transparent 12.5%, transparent 87%, #00d2ff 87.5%, #00d2ff), linear-gradient(30deg, #00d2ff 12%, transparent 12.5%, transparent 87%, #00d2ff 87.5%, #00d2ff), linear-gradient(150deg, #ff0844 12%, transparent 12.5%, transparent 87%, #ff0844 87.5%, #ff0844), linear-gradient(60deg, #c471f5 25%, transparent 25.5%, transparent 75%, #c471f5 75%, #c471f5), linear-gradient(60deg, #f093fb 25%, transparent 25.5%, transparent 75%, #f093fb 75%, #f093fb)'
    }
  }
}

// 🎭 TEMAS DINÁMICOS
export const DYNAMIC_THEMES = {
  neon: {
    primary: PREMIUM_COLORS.gradients.primary.neon,
    secondary: PREMIUM_COLORS.solids.secondary.midnightBlue,
    accent: PREMIUM_COLORS.solids.neon.neonCyan,
    background: PREMIUM_COLORS.solids.secondary.charcoal,
    text: '#ffffff',
    shadow: PREMIUM_COLORS.effects.shadows.neon
  },
  sunset: {
    primary: PREMIUM_COLORS.gradients.primary.sunset,
    secondary: PREMIUM_COLORS.gradients.secondary.gold,
    accent: PREMIUM_COLORS.solids.primary.sunsetOrange,
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    text: '#ffffff',
    shadow: PREMIUM_COLORS.effects.shadows.glow
  },
  aurora: {
    primary: PREMIUM_COLORS.gradients.primary.aurora,
    secondary: PREMIUM_COLORS.solids.primary.electricBlue,
    accent: PREMIUM_COLORS.solids.primary.vibrantPurple,
    background: PREMIUM_COLORS.backgrounds.animated.particles,
    text: '#ffffff',
    shadow: PREMIUM_COLORS.effects.shadows.colored
  },
  candy: {
    primary: PREMIUM_COLORS.gradients.primary.candy,
    secondary: PREMIUM_COLORS.solids.primary.cosmicPink,
    accent: PREMIUM_COLORS.solids.primary.electricYellow,
    background: 'linear-gradient(135deg, #ff6ec7 0%, #c73e1d 100%)',
    text: '#ffffff',
    shadow: PREMIUM_COLORS.effects.shadows.glow
  }
}

// 🎪 CLASES CSS UTILES
export const PREMIUM_CLASSES = {
  // 🌈 GRADIENTES
  gradients: {
    sunset: 'bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400',
    aurora: 'bg-gradient-to-br from-blue-600 via-cyan-500 to-purple-600',
    galaxy: 'bg-gradient-to-br from-indigo-600 via-purple-500 to-pink-500',
    ocean: 'bg-gradient-to-br from-blue-800 via-cyan-500 to-blue-800',
    fire: 'bg-gradient-to-br from-red-600 via-orange-500 to-yellow-400',
    neon: 'bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-500'
  },
  
  // ✨ EFECTOS VISUALES
  effects: {
    glow: 'shadow-lg shadow-purple-500/50',
    neon: 'shadow-lg shadow-cyan-500/50',
    soft: 'shadow-lg shadow-gray-500/25',
    hard: 'shadow-2xl shadow-gray-500/30'
  },

  // 🎨 TEXTURAS
  textures: {
    glass: 'backdrop-blur-xl bg-white/10 border border-white/20',
    glassDark: 'backdrop-blur-xl bg-black/10 border border-white/10',
    neumorphism: 'bg-gradient-to-br from-white/20 to-white/10 shadow-lg',
    holographic: 'bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-cyan-500/20'
  }
}

// 🎯 PALETA ACCESIBLE
export const ACCESSIBLE_COLORS = {
  text: {
    primary: '#ffffff',
    secondary: '#e5e5e5',
    accent: '#ffeb3b',
    muted: '#a0a0a0'
  },
  background: {
    primary: '#0a0a0a',
    secondary: '#1a1a1a',
    accent: '#2a2a2a'
  }
}
