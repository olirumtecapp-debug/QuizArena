/**
 * Quiz Arena - Illustrated Vector 3D Game Assets & Characters Library
 * High-definition, stylized 2.5D casual vector illustrations with gradients and specular highlights.
 */

const GAME_ASSETS = {
  // --- RESOURCES & BADGES ---
  coin: `
    <svg class="asset-svg asset-coin" viewBox="0 0 64 64" width="100%" height="100%">
      <defs>
        <radialGradient id="coinGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#FEF08A"/>
          <stop offset="45%" stop-color="#F59E0B"/>
          <stop offset="85%" stop-color="#D97706"/>
          <stop offset="100%" stop-color="#78350F"/>
        </radialGradient>
        <radialGradient id="coinInner" cx="30%" cy="30%" r="65%">
          <stop offset="0%" stop-color="#FFFBEB"/>
          <stop offset="50%" stop-color="#FBBF24"/>
          <stop offset="100%" stop-color="#B45309"/>
        </radialGradient>
        <linearGradient id="starGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="100%" stop-color="#FDE047"/>
        </linearGradient>
      </defs>
      <!-- Base Outer Coin -->
      <circle cx="32" cy="34" r="28" fill="#78350F" />
      <circle cx="32" cy="32" r="28" fill="url(#coinGrad)" stroke="#FEF08A" stroke-width="2"/>
      <!-- Inner Bevel -->
      <circle cx="32" cy="32" r="22" fill="url(#coinInner)" stroke="#B45309" stroke-width="1.5"/>
      <!-- Star Emblem in Center -->
      <polygon points="32,18 36,27 46,28 38,35 41,45 32,39 23,45 26,35 18,28 28,27" fill="url(#starGrad)" stroke="#D97706" stroke-width="1"/>
      <!-- Specular Highlight Curve -->
      <path d="M 16 26 A 20 20 0 0 1 48 26" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="2.5" stroke-linecap="round"/>
    </svg>
  `,

  energy: `
    <svg class="asset-svg asset-energy" viewBox="0 0 64 64" width="100%" height="100%">
      <defs>
        <radialGradient id="plasmaGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#67E8F9" stop-opacity="0.8"/>
          <stop offset="60%" stop-color="#06B6D4" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#0891B2" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="boltGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="30%" stop-color="#FEF08A"/>
          <stop offset="70%" stop-color="#F59E0B"/>
          <stop offset="100%" stop-color="#EA580C"/>
        </linearGradient>
        <filter id="boltGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2" result="blur"/>
          <feComposite in="SourceGraphic" in2="blur" operator="over"/>
        </filter>
      </defs>
      <!-- Glowing Aura -->
      <circle cx="32" cy="32" r="28" fill="url(#plasmaGlow)"/>
      <!-- Shadow Bolt -->
      <polygon points="36,4 16,34 32,34 26,60 50,28 34,28" fill="#7C2D12" transform="translate(0, 2)"/>
      <!-- Main Lightning Bolt -->
      <polygon points="36,4 16,34 32,34 26,60 50,28 34,28" fill="url(#boltGrad)" stroke="#FFFBEB" stroke-width="1.5" filter="url(#boltGlow)"/>
      <!-- Core Energy Flare -->
      <path d="M 33 12 L 24 30 L 32 30 L 28 48" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
    </svg>
  `,

  trophy: `
    <svg class="asset-svg asset-trophy" viewBox="0 0 64 64" width="100%" height="100%">
      <defs>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FEF08A"/>
          <stop offset="40%" stop-color="#F59E0B"/>
          <stop offset="80%" stop-color="#D97706"/>
          <stop offset="100%" stop-color="#78350F"/>
        </linearGradient>
        <linearGradient id="baseGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#3B82F6"/>
          <stop offset="100%" stop-color="#1E3A8A"/>
        </linearGradient>
      </defs>
      <!-- Base Pedestal -->
      <rect x="20" y="52" width="24" height="8" rx="2" fill="url(#baseGrad)" stroke="#1E293B" stroke-width="1.5"/>
      <rect x="26" y="44" width="12" height="9" fill="url(#goldGrad)"/>
      <!-- Handles -->
      <path d="M 18 16 C 8 16 8 32 18 34" fill="none" stroke="url(#goldGrad)" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M 46 16 C 56 16 56 32 46 34" fill="none" stroke="url(#goldGrad)" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Cup Body -->
      <path d="M 16 10 L 48 10 C 48 26 44 38 32 44 C 20 38 16 26 16 10 Z" fill="url(#goldGrad)" stroke="#FFFBEB" stroke-width="1.5"/>
      <!-- Star on Cup -->
      <polygon points="32,18 34,23 39,24 35,28 36,33 32,30 28,33 29,28 25,24 30,23" fill="#FFFFFF"/>
      <!-- Highlight -->
      <path d="M 22 14 C 20 22 23 28 28 32" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,

  // --- 3D CHESTS ---
  chestCommon: `
    <svg class="asset-svg asset-chest" viewBox="0 0 64 64" width="100%" height="100%">
      <defs>
        <linearGradient id="woodGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#B45309"/>
          <stop offset="50%" stop-color="#78350F"/>
          <stop offset="100%" stop-color="#451A03"/>
        </linearGradient>
        <linearGradient id="ironGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#94A3B8"/>
          <stop offset="50%" stop-color="#475569"/>
          <stop offset="100%" stop-color="#1E293B"/>
        </linearGradient>
      </defs>
      <!-- Chest Base Body -->
      <rect x="10" y="28" width="44" height="26" rx="4" fill="url(#woodGrad)" stroke="#1E293B" stroke-width="2"/>
      <!-- Chest Curved Lid -->
      <path d="M 8 28 C 8 16 20 12 32 12 C 44 12 56 16 56 28 Z" fill="url(#woodGrad)" stroke="#1E293B" stroke-width="2"/>
      <!-- Iron Bands & Straps -->
      <path d="M 18 13 C 18 18 18 45 18 54" stroke="url(#ironGrad)" stroke-width="4.5"/>
      <path d="M 46 13 C 46 18 46 45 46 54" stroke="url(#ironGrad)" stroke-width="4.5"/>
      <!-- Middle Lock Plate -->
      <rect x="27" y="24" width="10" height="12" rx="2" fill="#F59E0B" stroke="#78350F" stroke-width="1.5"/>
      <circle cx="32" cy="29" r="2" fill="#451A03"/>
      <polygon points="31,29 33,29 34,33 30,33" fill="#451A03"/>
    </svg>
  `,

  chestRare: `
    <svg class="asset-svg asset-chest" viewBox="0 0 64 64" width="100%" height="100%">
      <defs>
        <linearGradient id="silverGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F1F5F9"/>
          <stop offset="50%" stop-color="#94A3B8"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>
        <linearGradient id="sapphireGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#67E8F9"/>
          <stop offset="50%" stop-color="#0284C7"/>
          <stop offset="100%" stop-color="#0C4A6E"/>
        </linearGradient>
      </defs>
      <!-- Blue Inset Body -->
      <rect x="10" y="28" width="44" height="26" rx="4" fill="url(#sapphireGrad)" stroke="#0C4A6E" stroke-width="2"/>
      <!-- Lid -->
      <path d="M 8 28 C 8 15 20 10 32 10 C 44 10 56 15 56 28 Z" fill="url(#sapphireGrad)" stroke="#0C4A6E" stroke-width="2"/>
      <!-- Silver Bands -->
      <path d="M 18 11 C 18 18 18 45 18 54" stroke="url(#silverGrad)" stroke-width="5"/>
      <path d="M 46 11 C 46 18 46 45 46 54" stroke="url(#silverGrad)" stroke-width="5"/>
      <line x1="8" y1="28" x2="56" y2="28" stroke="url(#silverGrad)" stroke-width="4"/>
      <!-- Glowing Sapphire Gem Lock -->
      <circle cx="32" cy="30" r="6" fill="#38BDF8" stroke="#FFFFFF" stroke-width="1.5"/>
      <polygon points="32,26 35,30 32,34 29,30" fill="#FFFFFF"/>
    </svg>
  `,

  chestEpic: `
    <svg class="asset-svg asset-chest" viewBox="0 0 64 64" width="100%" height="100%">
      <defs>
        <linearGradient id="purpleChest" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#C084FC"/>
          <stop offset="50%" stop-color="#7E22CE"/>
          <stop offset="100%" stop-color="#3B0764"/>
        </linearGradient>
        <linearGradient id="goldFiligree" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FEF08A"/>
          <stop offset="50%" stop-color="#F59E0B"/>
          <stop offset="100%" stop-color="#78350F"/>
        </linearGradient>
      </defs>
      <!-- Velvet Body -->
      <rect x="10" y="28" width="44" height="26" rx="4" fill="url(#purpleChest)" stroke="#3B0764" stroke-width="2"/>
      <!-- Lid -->
      <path d="M 8 28 C 8 14 20 9 32 9 C 44 9 56 14 56 28 Z" fill="url(#purpleChest)" stroke="#3B0764" stroke-width="2"/>
      <!-- Gold Armor Plates -->
      <path d="M 18 10 C 18 18 18 45 18 54" stroke="url(#goldFiligree)" stroke-width="5"/>
      <path d="M 46 10 C 46 18 46 45 46 54" stroke="url(#goldFiligree)" stroke-width="5"/>
      <line x1="8" y1="28" x2="56" y2="28" stroke="url(#goldFiligree)" stroke-width="4"/>
      <!-- Crown / Amethyst Lock -->
      <polygon points="32,24 38,28 36,36 28,36 26,28" fill="#FDE047" stroke="#B45309" stroke-width="1"/>
      <polygon points="32,27 35,31 32,34 29,31" fill="#A855F7"/>
    </svg>
  `,

  chestLegendary: `
    <svg class="asset-svg asset-chest" viewBox="0 0 64 64" width="100%" height="100%">
      <defs>
        <linearGradient id="obsidianGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1E293B"/>
          <stop offset="50%" stop-color="#0F172A"/>
          <stop offset="100%" stop-color="#020617"/>
        </linearGradient>
        <linearGradient id="rubyAura" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FDA4AF"/>
          <stop offset="40%" stop-color="#E11D48"/>
          <stop offset="100%" stop-color="#881337"/>
        </linearGradient>
      </defs>
      <!-- Outer Glow -->
      <circle cx="32" cy="32" r="30" fill="rgba(244, 63, 94, 0.2)"/>
      <!-- Body -->
      <rect x="10" y="28" width="44" height="26" rx="5" fill="url(#obsidianGrad)" stroke="#E11D48" stroke-width="2"/>
      <!-- Curved Dragon Lid -->
      <path d="M 8 28 C 8 13 20 8 32 8 C 44 8 56 13 56 28 Z" fill="url(#obsidianGrad)" stroke="#E11D48" stroke-width="2"/>
      <!-- Fiery Gold Bands -->
      <path d="M 18 9 C 18 18 18 45 18 54" stroke="url(#rubyAura)" stroke-width="5"/>
      <path d="M 46 9 C 46 18 46 45 46 54" stroke="url(#rubyAura)" stroke-width="5"/>
      <line x1="8" y1="28" x2="56" y2="28" stroke="#FBBF24" stroke-width="3"/>
      <!-- Large Floating Diamond Star -->
      <polygon points="32,20 37,28 46,31 38,37 39,46 32,41 25,46 26,37 18,31 27,28" fill="url(#rubyAura)" stroke="#FFFBEB" stroke-width="1.5"/>
    </svg>
  `,

  // --- POWER-UPS ---
  puHourglass: `
    <svg class="asset-svg" viewBox="0 0 64 64" width="100%" height="100%">
      <defs>
        <linearGradient id="glassGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FEF08A"/>
          <stop offset="50%" stop-color="#F59E0B"/>
          <stop offset="100%" stop-color="#B45309"/>
        </linearGradient>
      </defs>
      <rect x="14" y="8" width="36" height="6" rx="3" fill="url(#glassGold)"/>
      <rect x="14" y="50" width="36" height="6" rx="3" fill="url(#glassGold)"/>
      <path d="M 18 14 C 18 30 28 32 28 32 C 28 32 18 34 18 50 L 46 50 C 46 34 36 32 36 32 C 36 32 46 30 46 14 Z" fill="rgba(6, 182, 212, 0.25)" stroke="url(#glassGold)" stroke-width="2"/>
      <!-- Sand -->
      <polygon points="20,18 44,18 34,30 30,30" fill="#38BDF8"/>
      <path d="M 22 48 C 22 40 42 40 42 48 Z" fill="#38BDF8"/>
      <circle cx="32" cy="35" r="1.5" fill="#E0F2FE"/>
    </svg>
  `,

  puTarget: `
    <svg class="asset-svg" viewBox="0 0 64 64" width="100%" height="100%">
      <defs>
        <radialGradient id="targetGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#EF4444"/>
          <stop offset="40%" stop-color="#B91C1C"/>
          <stop offset="80%" stop-color="#FFFFFF"/>
          <stop offset="100%" stop-color="#EF4444"/>
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="26" fill="none" stroke="#EF4444" stroke-width="4"/>
      <circle cx="32" cy="32" r="18" fill="none" stroke="#FFFFFF" stroke-width="4"/>
      <circle cx="32" cy="32" r="10" fill="#EF4444" stroke="#B91C1C" stroke-width="2"/>
      <circle cx="32" cy="32" r="3" fill="#FFFFFF"/>
      <line x1="32" y1="4" x2="32" y2="60" stroke="#EF4444" stroke-width="2"/>
      <line x1="4" y1="32" x2="60" y2="32" stroke="#EF4444" stroke-width="2"/>
    </svg>
  `,

  puFreeze: `
    <svg class="asset-svg" viewBox="0 0 64 64" width="100%" height="100%">
      <defs>
        <radialGradient id="frostGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#BAE6FD"/>
          <stop offset="60%" stop-color="#38BDF8"/>
          <stop offset="100%" stop-color="#0284C7"/>
        </radialGradient>
      </defs>
      <!-- Snowflake Crystal -->
      <polygon points="32,6 36,18 48,12 40,24 52,24 42,32 52,40 40,40 48,52 36,46 32,58 28,46 16,52 24,40 12,40 22,32 12,24 24,24 16,12 28,18" fill="url(#frostGlow)" stroke="#FFFFFF" stroke-width="1.5"/>
      <circle cx="32" cy="32" r="7" fill="#FFFFFF"/>
    </svg>
  `,

  puSwap: `
    <svg class="asset-svg" viewBox="0 0 64 64" width="100%" height="100%">
      <defs>
        <linearGradient id="swapGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FDE047"/>
          <stop offset="50%" stop-color="#F59E0B"/>
          <stop offset="100%" stop-color="#EA580C"/>
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="26" fill="rgba(245, 158, 11, 0.15)"/>
      <path d="M 18 24 A 16 16 0 0 1 46 22 L 42 16 M 46 22 L 46 28" fill="none" stroke="url(#swapGrad)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 46 40 A 16 16 0 0 1 18 42 L 22 48 M 18 42 L 18 36" fill="none" stroke="url(#swapGrad)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,

  puShield: `
    <svg class="asset-svg" viewBox="0 0 64 64" width="100%" height="100%">
      <defs>
        <linearGradient id="shieldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#60A5FA"/>
          <stop offset="50%" stop-color="#2563EB"/>
          <stop offset="100%" stop-color="#1E3A8A"/>
        </linearGradient>
      </defs>
      <path d="M 32 6 L 52 14 C 52 38 32 56 32 58 C 32 56 12 38 12 14 Z" fill="url(#shieldGrad)" stroke="#93C5FD" stroke-width="2.5"/>
      <path d="M 32 14 L 46 20 C 46 36 32 48 32 48 C 32 48 18 36 18 20 Z" fill="none" stroke="#FFFFFF" stroke-width="2"/>
      <polygon points="32,24 35,30 41,31 37,35 38,41 32,38 26,41 27,35 23,31 29,30" fill="#FEF08A"/>
    </svg>
  `,

  puHint: `
    <svg class="asset-svg" viewBox="0 0 64 64" width="100%" height="100%">
      <defs>
        <radialGradient id="bulbGrad" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stop-color="#FEF08A"/>
          <stop offset="60%" stop-color="#EAB308"/>
          <stop offset="100%" stop-color="#CA8A04"/>
        </radialGradient>
      </defs>
      <!-- Glow rays -->
      <line x1="32" y1="4" x2="32" y2="10" stroke="#FDE047" stroke-width="3" stroke-linecap="round"/>
      <line x1="14" y1="14" x2="18" y2="18" stroke="#FDE047" stroke-width="3" stroke-linecap="round"/>
      <line x1="50" y1="14" x2="46" y2="18" stroke="#FDE047" stroke-width="3" stroke-linecap="round"/>
      <!-- Glass Bulb -->
      <path d="M 22 28 C 22 18 26 12 32 12 C 38 12 42 18 42 28 C 42 34 38 38 38 44 L 26 44 C 26 38 22 34 22 28 Z" fill="url(#bulbGrad)" stroke="#FEF08A" stroke-width="2"/>
      <!-- Base & Filament -->
      <rect x="27" y="44" width="10" height="4" rx="1" fill="#94A3B8"/>
      <rect x="29" y="48" width="6" height="4" rx="1" fill="#64748B"/>
      <path d="M 28 26 L 32 20 L 36 26" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,

  // --- ILLUSTRATED CHARACTERS / AVATARS ---
  avatarFox: `
    <svg class="asset-svg asset-avatar" viewBox="0 0 80 80" width="100%" height="100%">
      <defs>
        <linearGradient id="foxFur" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FB923C"/>
          <stop offset="70%" stop-color="#EA580C"/>
          <stop offset="100%" stop-color="#9A3412"/>
        </linearGradient>
        <linearGradient id="foxWhite" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="100%" stop-color="#E2E8F0"/>
        </linearGradient>
      </defs>
      <!-- Background Circle -->
      <circle cx="40" cy="40" r="38" fill="linear-gradient(135deg, #F59E0B, #EA580C)" stroke="#FEF08A" stroke-width="2"/>
      <!-- Ears -->
      <polygon points="18,36 14,12 34,24" fill="url(#foxFur)"/>
      <polygon points="20,32 18,17 31,25" fill="#451A03"/>
      <polygon points="62,36 66,12 46,24" fill="url(#foxFur)"/>
      <polygon points="60,32 62,17 49,25" fill="#451A03"/>
      <!-- Head -->
      <circle cx="40" cy="44" r="24" fill="url(#foxFur)"/>
      <!-- White Cheeks -->
      <path d="M 20 44 C 20 56 32 64 40 64 C 48 64 60 56 60 44 C 54 46 48 42 40 46 C 32 42 26 46 20 44 Z" fill="url(#foxWhite)"/>
      <!-- Scholar Glasses -->
      <circle cx="31" cy="40" r="7" fill="rgba(56, 189, 248, 0.3)" stroke="#7C3AED" stroke-width="2"/>
      <circle cx="49" cy="40" r="7" fill="rgba(56, 189, 248, 0.3)" stroke="#7C3AED" stroke-width="2"/>
      <line x1="38" y1="40" x2="42" y2="40" stroke="#7C3AED" stroke-width="2"/>
      <!-- Eyes & Nose -->
      <circle cx="31" cy="40" r="2.5" fill="#1E293B"/>
      <circle cx="49" cy="40" r="2.5" fill="#1E293B"/>
      <polygon points="40,49 43,53 37,53" fill="#1E293B"/>
      <!-- Smile -->
      <path d="M 37 55 Q 40 58 43 55" fill="none" stroke="#1E293B" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  `,

  avatarLion: `
    <svg class="asset-svg asset-avatar" viewBox="0 0 80 80" width="100%" height="100%">
      <defs>
        <linearGradient id="maneGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#B45309"/>
          <stop offset="50%" stop-color="#78350F"/>
          <stop offset="100%" stop-color="#451A03"/>
        </linearGradient>
        <linearGradient id="lionFur" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FDE047"/>
          <stop offset="70%" stop-color="#EAB308"/>
          <stop offset="100%" stop-color="#CA8A04"/>
        </linearGradient>
      </defs>
      <!-- Background Circle -->
      <circle cx="40" cy="40" r="38" fill="linear-gradient(135deg, #EAB308, #B45309)" stroke="#FEF08A" stroke-width="2"/>
      <!-- Big Fluffy Mane -->
      <circle cx="40" cy="42" r="28" fill="url(#maneGrad)"/>
      <!-- Face -->
      <circle cx="40" cy="44" r="18" fill="url(#lionFur)"/>
      <circle cx="26" cy="32" r="5" fill="url(#lionFur)"/>
      <circle cx="54" cy="32" r="5" fill="url(#lionFur)"/>
      <!-- Golden Crown -->
      <polygon points="30,22 33,14 40,18 47,14 50,22" fill="#FBBF24" stroke="#78350F" stroke-width="1"/>
      <circle cx="40" cy="18" r="1.5" fill="#EF4444"/>
      <!-- Eyes & Snout -->
      <circle cx="34" cy="42" r="2.5" fill="#1E293B"/>
      <circle cx="46" cy="42" r="2.5" fill="#1E293B"/>
      <ellipse cx="40" cy="49" rx="4" ry="2.5" fill="#451A03"/>
      <path d="M 37 52 Q 40 55 43 52" fill="none" stroke="#1E293B" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  `,

  avatarRobot: `
    <svg class="asset-svg asset-avatar" viewBox="0 0 80 80" width="100%" height="100%">
      <defs>
        <linearGradient id="robotMetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E2E8F0"/>
          <stop offset="50%" stop-color="#94A3B8"/>
          <stop offset="100%" stop-color="#475569"/>
        </linearGradient>
      </defs>
      <!-- Background Circle -->
      <circle cx="40" cy="40" r="38" fill="linear-gradient(135deg, #0EA5E9, #3B82F6)" stroke="#BAE6FD" stroke-width="2"/>
      <!-- Antenna -->
      <line x1="40" y1="12" x2="40" y2="24" stroke="#94A3B8" stroke-width="3"/>
      <circle cx="40" cy="10" r="4" fill="#F59E0B" stroke="#FEF08A" stroke-width="1"/>
      <!-- Head Chassis -->
      <rect x="20" y="24" width="40" height="34" rx="8" fill="url(#robotMetal)" stroke="#1E293B" stroke-width="2"/>
      <!-- Glass Screen -->
      <rect x="25" y="29" width="30" height="18" rx="4" fill="#0F172A" stroke="#0284C7" stroke-width="1.5"/>
      <!-- Glowing Eyes -->
      <circle cx="33" cy="38" r="3.5" fill="#38BDF8"/>
      <circle cx="47" cy="38" r="3.5" fill="#38BDF8"/>
      <!-- Smile grid -->
      <path d="M 32 51 L 48 51" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,

  avatarPanda: `
    <svg class="asset-svg asset-avatar" viewBox="0 0 80 80" width="100%" height="100%">
      <!-- Background -->
      <circle cx="40" cy="40" r="38" fill="linear-gradient(135deg, #10B981, #047857)" stroke="#A7F3D0" stroke-width="2"/>
      <!-- Ears -->
      <circle cx="22" cy="24" r="8" fill="#1E293B"/>
      <circle cx="58" cy="24" r="8" fill="#1E293B"/>
      <!-- Head -->
      <circle cx="40" cy="42" r="22" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <!-- Eye Patches -->
      <ellipse cx="31" cy="40" rx="6" ry="7" fill="#1E293B" transform="rotate(-15 31 40)"/>
      <ellipse cx="49" cy="40" rx="6" ry="7" fill="#1E293B" transform="rotate(15 49 40)"/>
      <circle cx="32" cy="39" r="2" fill="#FFFFFF"/>
      <circle cx="48" cy="39" r="2" fill="#FFFFFF"/>
      <!-- Nose & Mouth -->
      <ellipse cx="40" cy="47" rx="3.5" ry="2.5" fill="#1E293B"/>
      <path d="M 37 50 Q 40 53 43 50" fill="none" stroke="#1E293B" stroke-width="1.5" stroke-linecap="round"/>
      <!-- Red Headband -->
      <path d="M 18 30 Q 40 26 62 30" fill="none" stroke="#EF4444" stroke-width="4"/>
    </svg>
  `,

  avatarWizard: `
    <svg class="asset-svg asset-avatar" viewBox="0 0 80 80" width="100%" height="100%">
      <!-- Background -->
      <circle cx="40" cy="40" r="38" fill="linear-gradient(135deg, #8B5CF6, #4C1D95)" stroke="#DDD6FE" stroke-width="2"/>
      <!-- Beard -->
      <path d="M 28 44 C 28 62 52 62 52 44 Z" fill="#F1F5F9"/>
      <!-- Face -->
      <circle cx="40" cy="40" r="14" fill="#FED7AA"/>
      <!-- Eyes & Monocle -->
      <circle cx="36" cy="39" r="2" fill="#1E293B"/>
      <circle cx="44" cy="39" r="4.5" fill="rgba(147, 197, 253, 0.4)" stroke="#F59E0B" stroke-width="1.5"/>
      <circle cx="44" cy="39" r="2" fill="#1E293B"/>
      <!-- Wizard Hat -->
      <polygon points="40,8 24,30 56,30" fill="#6D28D9" stroke="#FDE047" stroke-width="1"/>
      <ellipse cx="40" cy="30" rx="20" ry="4" fill="#5B21B6"/>
      <polygon points="40,16 41,19 44,19 42,21 43,24 40,22 37,24 38,21 36,19 39,19" fill="#FDE047"/>
    </svg>
  `,

  avatarQueen: `
    <svg class="asset-svg asset-avatar" viewBox="0 0 80 80" width="100%" height="100%">
      <!-- Background -->
      <circle cx="40" cy="40" r="38" fill="linear-gradient(135deg, #EC4899, #BE185D)" stroke="#FBCFE8" stroke-width="2"/>
      <!-- Hair -->
      <circle cx="40" cy="42" r="20" fill="#FBBF24"/>
      <!-- Face -->
      <circle cx="40" cy="44" r="14" fill="#FED7AA"/>
      <!-- Tiara Crown -->
      <polygon points="30,30 35,22 40,27 45,22 50,30" fill="#FDE047" stroke="#B45309" stroke-width="1"/>
      <circle cx="40" cy="25" r="1.5" fill="#38BDF8"/>
      <!-- Eyes & Smile -->
      <circle cx="35" cy="43" r="2" fill="#1E293B"/>
      <circle cx="45" cy="43" r="2" fill="#1E293B"/>
      <path d="M 37 49 Q 40 52 43 49" fill="none" stroke="#BE185D" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  `
};

window.GAME_ASSETS = GAME_ASSETS;
