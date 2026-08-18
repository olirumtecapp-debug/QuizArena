/**
 * Quiz Arena - State Management & Storage
 */

const STORAGE_KEY = 'QUIZ_ARENA_DATA_V1';

const DEFAULT_PLAYER = {
  name: 'Jogador Campeão',
  avatar: '🦊',
  avatarFrame: 'frame-gold',
  level: 1,
  xp: 0,
  maxXp: 100,
  coins: 450,
  energy: 5,
  maxEnergy: 5,
  lastEnergyRecharge: Date.now(),
  spins: 2,
  
  // Power-ups count
  inventory: {
    timePlus: 3,    // +10s
    fiftyFifty: 2,   // 50/50
    freeze: 2,       // Congelar
    swap: 2,         // Trocar pergunta
    secondChance: 1, // 2ª chance
    hint: 3          // Dica
  },

  // Campaign chapters progress (each level has stars: 0, 1, 2, 3)
  campaign: {
    unlockedChapter: 1,
    unlockedLevel: 1,
    levels: {
      '1-1': { stars: 0, score: 0 },
      '1-2': { stars: 0, score: 0 },
      '1-3': { stars: 0, score: 0 },
      '1-4': { stars: 0, score: 0 },
      '1-5': { stars: 0, score: 0 },
    },
    openedChests: []
  },

  // Daily reward 7-day calendar
  dailyCalendar: {
    lastClaimDay: 0,
    lastClaimTimestamp: 0,
    claimedDays: []
  },

  // Missions
  missions: [
    { id: 'm1', text: 'Acerte 5 perguntas corretamente', progress: 0, target: 5, rewardCoins: 80, rewardXp: 30, completed: false, claimed: false },
    { id: 'm2', text: 'Ganhe 200 moedas em partidas', progress: 0, target: 200, rewardCoins: 100, rewardXp: 40, completed: false, claimed: false },
    { id: 'm3', text: 'Complete 2 partidas de qualquer modo', progress: 0, target: 2, rewardCoins: 120, rewardXp: 50, completed: false, claimed: false },
    { id: 'm4', text: 'Alcance um combo de x3 em uma partida', progress: 0, target: 1, rewardCoins: 150, rewardXp: 60, completed: false, claimed: false },
    { id: 'm5', text: 'Use 2 power-ups durante os jogos', progress: 0, target: 2, rewardCoins: 90, rewardXp: 35, completed: false, claimed: false }
  ],

  // Chests ready or keys
  chests: {
    common: 1,
    rare: 1,
    epic: 0,
    legendary: 0
  },

  // Shop Pack Cooldowns (Timestamp until next purchase)
  packCooldowns: {
    'pack-starter': 0,
    'pack-pro': 0,
    'pack-legendary': 0
  },

  // Cosmetic unlocks
  unlockedAvatars: ['🦊', '🐼', '🦁', '🤖'],
  unlockedFrames: ['frame-default', 'frame-gold'],
  activeTheme: 'theme-ocean',

  // Statistics
  stats: {
    gamesPlayed: 0,
    gamesWon: 0,
    questionsAnswered: 0,
    questionsCorrect: 0,
    maxCombo: 0,
    totalCoinsEarned: 0,
    chestsOpened: 0
  },

  // Weekly Leaderboard score
  weeklyScore: 1250,

  settings: {
    sfx: true,
    music: true,
    haptics: true
  },

  tutorialCompleted: false
};

class GameStorage {
  constructor() {
    this.data = this.load();
    this.checkEnergyRecharge();
  }

  load() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return Object.assign({}, DEFAULT_PLAYER, JSON.parse(saved));
      }
    } catch (e) {
      console.error("Storage load error:", e);
    }
    return JSON.parse(JSON.stringify(DEFAULT_PLAYER));
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (e) {
      console.error("Storage save error:", e);
    }
  }

  reset() {
    this.data = JSON.parse(JSON.stringify(DEFAULT_PLAYER));
    this.save();
  }

  // Energy Recharge System (1 energy every 5 minutes = 300000 ms)
  checkEnergyRecharge() {
    const RECHARGE_TIME = 5 * 60 * 1000;
    const now = Date.now();
    if (this.data.energy < this.data.maxEnergy) {
      const elapsed = now - this.data.lastEnergyRecharge;
      const pointsToAdd = Math.floor(elapsed / RECHARGE_TIME);
      if (pointsToAdd > 0) {
        this.data.energy = Math.min(this.data.maxEnergy, this.data.energy + pointsToAdd);
        this.data.lastEnergyRecharge = now - (elapsed % RECHARGE_TIME);
        this.save();
      }
    } else {
      this.data.lastEnergyRecharge = now;
    }
  }

  consumeEnergy(amount = 1) {
    if (this.data.energy >= amount) {
      this.data.energy -= amount;
      this.data.lastEnergyRecharge = Date.now();
      this.save();
      return true;
    }
    return false;
  }

  addCoins(amount) {
    this.data.coins += amount;
    this.data.stats.totalCoinsEarned += amount;
    this.updateMissionProgress('m2', amount);
    this.save();
  }

  spendCoins(amount) {
    if (this.data.coins >= amount) {
      this.data.coins -= amount;
      this.save();
      return true;
    }
    return false;
  }

  addXP(amount) {
    this.data.xp += amount;
    let leveledUp = false;
    while (this.data.xp >= this.data.maxXp) {
      this.data.xp -= this.data.maxXp;
      this.data.level++;
      this.data.maxXp = Math.floor(this.data.maxXp * 1.35);
      leveledUp = true;
    }
    this.save();
    return leveledUp;
  }

  addWeeklyScore(amount) {
    this.data.weeklyScore += amount;
    this.save();
  }

  updateMissionProgress(missionId, delta = 1) {
    const mission = this.data.missions.find(m => m.id === missionId);
    if (mission && !mission.completed) {
      mission.progress = Math.min(mission.target, mission.progress + delta);
      if (mission.progress >= mission.target) {
        mission.completed = true;
      }
      this.save();
    }
  }

  claimMission(missionId) {
    const mission = this.data.missions.find(m => m.id === missionId);
    if (mission && mission.completed && !mission.claimed) {
      mission.claimed = true;
      this.addCoins(mission.rewardCoins);
      const lvlUp = this.addXP(mission.rewardXp);
      this.save();
      return { mission, lvlUp };
    }
    return null;
  }

  usePowerup(key) {
    if (this.data.inventory[key] && this.data.inventory[key] > 0) {
      this.data.inventory[key]--;
      this.updateMissionProgress('m5', 1);
      this.save();
      return true;
    }
    return false;
  }

  addPowerup(key, count = 1) {
    if (!this.data.inventory[key]) this.data.inventory[key] = 0;
    this.data.inventory[key] += count;
    this.save();
  }

  saveCampaignLevel(chapter, level, stars, score) {
    const key = `${chapter}-${level}`;
    const current = this.data.campaign.levels[key] || { stars: 0, score: 0 };
    if (stars > current.stars) {
      current.stars = stars;
    }
    if (score > current.score) {
      current.score = score;
    }
    this.data.campaign.levels[key] = current;

    // Unlock next level
    if (chapter === this.data.campaign.unlockedChapter && level === this.data.campaign.unlockedLevel) {
      if (level < 5) {
        this.data.campaign.unlockedLevel++;
      } else if (chapter < 8) {
        this.data.campaign.unlockedChapter++;
        this.data.campaign.unlockedLevel = 1;
      }
    }
    this.save();
  }

  openChest(type = 'common') {
    if (this.data.chests[type] > 0) {
      this.data.chests[type]--;
      this.data.stats.chestsOpened++;
      this.save();

      // Generate drops based on chest tier
      const drops = { coins: 0, xp: 0, powerups: [], cosmetic: null };
      if (type === 'common') {
        drops.coins = 60 + Math.floor(Math.random() * 50);
        drops.xp = 30;
        drops.powerups.push({ type: 'timePlus', count: 1 });
      } else if (type === 'rare') {
        drops.coins = 150 + Math.floor(Math.random() * 100);
        drops.xp = 70;
        drops.powerups.push({ type: 'fiftyFifty', count: 1 });
        drops.powerups.push({ type: 'freeze', count: 1 });
      } else if (type === 'epic') {
        drops.coins = 350 + Math.floor(Math.random() * 200);
        drops.xp = 150;
        drops.powerups.push({ type: 'swap', count: 2 });
        drops.powerups.push({ type: 'secondChance', count: 1 });
      } else if (type === 'legendary') {
        drops.coins = 800 + Math.floor(Math.random() * 400);
        drops.xp = 300;
        drops.powerups.push({ type: 'secondChance', count: 2 });
        drops.powerups.push({ type: 'hint', count: 3 });
      }

      // Apply drops
      this.addCoins(drops.coins);
      this.addXP(drops.xp);
      drops.powerups.forEach(p => this.addPowerup(p.type, p.count));

      return drops;
    }
    return null;
  }

  buyPack(pack) {
    if (this.data.coins < pack.priceCoins) {
      return { success: false, reason: 'coins' };
    }
    const now = Date.now();
    if (!this.data.packCooldowns) this.data.packCooldowns = {};
    const currentCooldown = this.data.packCooldowns[pack.id] || 0;
    if (now < currentCooldown) {
      return { success: false, reason: 'cooldown', remaining: currentCooldown - now };
    }

    if (!this.spendCoins(pack.priceCoins)) {
      return { success: false, reason: 'coins' };
    }

    // Set cooldown
    this.data.packCooldowns[pack.id] = now + pack.cooldownMs;

    // Deliver rewards
    if (pack.rewards.powerups) {
      Object.entries(pack.rewards.powerups).forEach(([k, qty]) => {
        this.addPowerup(k, qty);
      });
    }
    if (pack.rewards.chests) {
      Object.entries(pack.rewards.chests).forEach(([k, qty]) => {
        this.data.chests[k] = (this.data.chests[k] || 0) + qty;
      });
    }
    if (pack.rewards.spins) {
      this.data.spins = (this.data.spins || 0) + pack.rewards.spins;
    }
    if (pack.rewards.xp) {
      this.addXP(pack.rewards.xp);
    }

    this.save();
    return { success: true };
  }
}

window.gameStorage = new GameStorage();
