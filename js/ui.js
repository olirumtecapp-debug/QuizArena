/**
 * Quiz Arena - UI View Controller & Modal Managers
 */

class UIManager {
  constructor() {
    this.currentScreen = 'menu';
    this.wheelSlices = [
      { id: 'historia', name: 'História', icon: '🏛️', color: '#D97706', mult: 1 },
      { id: 'geografia', name: 'Geografia', icon: '🌍', color: '#10B981', mult: 1 },
      { id: 'ciencia', name: 'Ciência', icon: '🔬', color: '#06B6D4', mult: 2 }, // 2x Lucky Slice!
      { id: 'esportes', name: 'Esportes', icon: '⚽', color: '#EF4444', mult: 1 },
      { id: 'cinema', name: 'Filmes', icon: '🎬', color: '#8B5CF6', mult: 1 },
      { id: 'musica', name: 'Música', icon: '🎵', color: '#EC4899', mult: 1 },
      { id: 'tecnologia', name: 'Tecnologia', icon: '💻', color: '#3B82F6', mult: 2 }, // 2x Lucky Slice!
      { id: 'cultura', name: 'Cultura', icon: '🎨', color: '#F97316', mult: 1 },
      { id: 'curiosidades', name: 'Curioso', icon: '💡', color: '#EAB308', mult: 1 },
      { id: 'misterio', name: 'Mistério', icon: '🔮', color: '#6366F1', mult: 2 } // 2x Lucky Slice!
    ];
    this.isSpinning = false;
    this.wheelRotation = 0;
    this.selectedWheelCategory = null;

    this.campaignCurrentChapter = 1;
  }

  init() {
    this.updateHUD();
    this.updatePowerupDockCounts();
    this.renderWheel();
    this.renderCampaignMap();
    this.renderMissionsList();
    this.renderRanking();
    this.renderCalendar();
    this.renderChests();
    this.renderShop();
    this.renderProfile();

    // Check first-time tutorial
    if (!window.gameStorage.data.tutorialCompleted) {
      setTimeout(() => this.showTutorial(), 500);
    }

    window.addEventListener('resize', () => {
      this.renderWheel();
    });
  }

  updatePowerupDockCounts() {
    const inv = window.gameStorage.data.inventory;
    const map = {
      'btn-pu-time': { count: inv.timePlus || 0, badge: 'badge-pu-time', svg: window.GAME_ASSETS.puHourglass },
      'btn-pu-fifty': { count: inv.fiftyFifty || 0, badge: 'badge-pu-fifty', svg: window.GAME_ASSETS.puTarget },
      'btn-pu-freeze': { count: inv.freeze || 0, badge: 'badge-pu-freeze', svg: window.GAME_ASSETS.puFreeze },
      'btn-pu-swap': { count: inv.swap || 0, badge: 'badge-pu-swap', svg: window.GAME_ASSETS.puSwap },
      'btn-pu-shield': { count: inv.secondChance || 0, badge: 'badge-pu-shield', svg: window.GAME_ASSETS.puShield },
      'btn-pu-hint': { count: inv.hint || 0, badge: 'badge-pu-hint', svg: window.GAME_ASSETS.puHint }
    };

    Object.entries(map).forEach(([btnId, info]) => {
      const badge = document.getElementById(info.badge);
      const btn = document.getElementById(btnId);
      if (badge) badge.innerText = info.count;
      if (btn) {
        const iconEl = btn.querySelector('.powerup-icon');
        if (iconEl && info.svg) iconEl.innerHTML = info.svg;
      }
    });
  }

  // --- SCREEN ROUTING ---

  switchScreen(screenId) {
    window.soundEngine.playClick();
    const screens = document.querySelectorAll('.screen');
    screens.forEach(s => s.classList.remove('active'));

    const target = document.getElementById(`screen-${screenId}`);
    if (target) {
      target.classList.add('active');
      this.currentScreen = screenId;
    }

    // Update Bottom Nav active state
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      if (item.dataset.screen === screenId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    this.updateHUD();

    if (screenId === 'wheel') setTimeout(() => this.renderWheel(), 50);
    if (screenId === 'campaign') this.renderCampaignMap();
    if (screenId === 'missions') this.renderMissionsList();
    if (screenId === 'ranking') this.renderRanking();
    if (screenId === 'calendar') this.renderCalendar();
    if (screenId === 'chests') this.renderChests();
    if (screenId === 'shop') this.renderShop();
    if (screenId === 'profile') this.renderProfile();
    if (screenId === 'guide') this.renderGuide('powerups');
  }

  updateHUD() {
    const data = window.gameStorage.data;

    // Coins & Energy
    const coinsEl = document.getElementById('hud-coins');
    const energyEl = document.getElementById('hud-energy');
    const coinIconEl = document.getElementById('hud-coin-icon');
    const energyIconEl = document.getElementById('hud-energy-icon');
    const heroTrophyEl = document.getElementById('hero-trophy-icon');

    if (coinsEl) coinsEl.innerText = data.coins;
    if (energyEl) energyEl.innerText = `${data.energy}/${data.maxEnergy}`;
    if (coinIconEl) coinIconEl.innerHTML = window.GAME_ASSETS.coin;
    if (energyIconEl) energyIconEl.innerHTML = window.GAME_ASSETS.energy;
    if (heroTrophyEl) heroTrophyEl.innerHTML = window.GAME_ASSETS.trophy;

    // Avatar & Level
    const avatarEl = document.getElementById('hud-avatar');
    const levelEl = document.getElementById('hud-level');
    const nameEl = document.getElementById('hud-player-name');
    const xpFillEl = document.getElementById('hud-xp-fill');

    if (avatarEl) {
      const avMap = { '🦊': 'avatarFox', '🦁': 'avatarLion', '🤖': 'avatarRobot', '🐼': 'avatarPanda', '🧙‍♂️': 'avatarWizard', '👑': 'avatarQueen' };
      const avKey = avMap[data.avatar] || 'avatarFox';
      avatarEl.innerHTML = window.GAME_ASSETS[avKey] || data.avatar;
    }
    if (levelEl) levelEl.innerText = data.level;
    if (nameEl) nameEl.innerText = data.name;
    if (xpFillEl) {
      const xpPercent = Math.min(100, (data.xp / data.maxXp) * 100);
      xpFillEl.style.width = `${xpPercent}%`;
    }

    // Update badges
    const uncollectedMissions = data.missions.some(m => m.completed && !m.claimed);
    const missionBadge = document.getElementById('badge-missions');
    if (missionBadge) missionBadge.style.display = uncollectedMissions ? 'block' : 'none';

    const hasChests = Object.values(data.chests).some(c => c > 0);
    const chestBadge = document.getElementById('badge-chests');
    if (chestBadge) chestBadge.style.display = hasChests ? 'block' : 'none';
  }

  showToast(text, color = '#10B981') {
    window.particleEngine.showFloatingText(text, window.innerWidth / 2, window.innerHeight / 2, color, '18px');
  }

  // --- LUCKY WHEEL CANVAS ENGINE ---

  renderWheel() {
    const canvas = document.getElementById('wheel-canvas');
    if (!canvas) return;
    
    // Auto-detect container dimensions (fallback to 300 if container is hidden/0)
    const container = canvas.parentElement;
    let clientSize = 300;
    if (container && container.clientWidth > 0 && container.clientHeight > 0) {
      clientSize = Math.min(container.clientWidth, container.clientHeight);
    }
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    
    if (canvas.width !== clientSize * dpr || canvas.height !== clientSize * dpr) {
      canvas.width = clientSize * dpr;
      canvas.height = clientSize * dpr;
    }

    const ctx = canvas.getContext('2d');
    const size = canvas.width;
    const center = size / 2;
    const radius = Math.max(20, center - (8 * dpr));
    const sliceAngle = (Math.PI * 2) / this.wheelSlices.length;

    ctx.clearRect(0, 0, size, size);

    this.wheelSlices.forEach((slice, i) => {
      const angle = this.wheelRotation + i * sliceAngle;

      ctx.beginPath();
      ctx.moveTo(center, center);
      ctx.arc(center, center, radius, angle, angle + sliceAngle);
      ctx.closePath();
      ctx.fillStyle = slice.color;
      ctx.fill();

      // Border line
      ctx.lineWidth = 2 * dpr;
      ctx.strokeStyle = '#FFFFFF';
      ctx.stroke();

      // Draw Icon and Text
      ctx.save();
      ctx.translate(center, center);
      ctx.rotate(angle + sliceAngle / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `bold ${Math.max(11, 13 * dpr * (clientSize / 290))}px Fredoka, sans-serif`;
      ctx.shadowColor = 'rgba(0,0,0,0.8)';
      ctx.shadowBlur = 4 * dpr;

      const label = slice.mult > 1 ? `${slice.icon} ${slice.name} [2x]` : `${slice.icon} ${slice.name}`;
      ctx.fillText(label, radius - (12 * dpr), 4 * dpr);
      ctx.restore();
    });
  }

  spinWheel() {
    if (this.isSpinning) return;
    this.isSpinning = true;
    window.soundEngine.playPop();

    const btnSpin = document.getElementById('btn-spin-wheel');
    if (btnSpin) btnSpin.disabled = true;

    // Reset showcase card
    const showcase = document.getElementById('selected-cat-card');
    if (showcase) showcase.classList.remove('show');

    // Pick random target slice
    const targetSliceIdx = Math.floor(Math.random() * this.wheelSlices.length);
    const targetSlice = this.wheelSlices[targetSliceIdx];
    this.selectedWheelCategory = targetSlice;

    const sliceAngle = (Math.PI * 2) / this.wheelSlices.length;
    // The pointer is at the TOP (-PI/2). To align the slice center with top:
    // angle + (idx * sliceAngle) + (sliceAngle / 2) == 3*PI/2 (top)
    const extraRounds = (4 + Math.floor(Math.random() * 3)) * (Math.PI * 2);
    const targetAngle = (3 * Math.PI / 2) - (targetSliceIdx * sliceAngle) - (sliceAngle / 2);
    const finalRotation = this.wheelRotation + extraRounds + (targetAngle - (this.wheelRotation % (Math.PI * 2)));

    const startRot = this.wheelRotation;
    const totalDistance = finalRotation - startRot;
    const duration = 3800;
    const startTime = performance.now();

    let lastTickAngle = startRot;
    const pointer = document.getElementById('wheel-pointer');

    const animateWheel = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      this.wheelRotation = startRot + totalDistance * ease;
      this.renderWheel();

      // Sound tick on passing slice boundary
      if (Math.abs(this.wheelRotation - lastTickAngle) >= sliceAngle * 0.8) {
        lastTickAngle = this.wheelRotation;
        window.soundEngine.playWheelTick(500 + Math.random() * 200);
        if (pointer) {
          pointer.classList.add('ticking');
          setTimeout(() => pointer.classList.remove('ticking'), 60);
        }
      }

      if (progress < 1) {
        requestAnimationFrame(animateWheel);
      } else {
        this.isSpinning = false;
        if (btnSpin) btnSpin.disabled = false;
        window.soundEngine.playWheelStop();
        window.particleEngine.createConfetti(window.innerWidth / 2, window.innerHeight / 2, 40);

        this.showSelectedWheelCategory(targetSlice);
      }
    };

    requestAnimationFrame(animateWheel);
  }

  showSelectedWheelCategory(slice) {
    const showcase = document.getElementById('selected-cat-card');
    const iconEl = document.getElementById('sel-cat-icon');
    const titleEl = document.getElementById('sel-cat-title');
    const descEl = document.getElementById('sel-cat-desc');
    const btnPlay = document.getElementById('btn-play-wheel-match');

    if (iconEl) iconEl.innerText = slice.icon;
    if (titleEl) titleEl.innerText = slice.name + (slice.mult > 1 ? ' (Bônus 2x Moedas!)' : '');
    if (descEl) descEl.innerText = slice.mult > 1 ? 'Parabéns! Partida com recompensa DOBRADA!' : 'Categoria selecionada pela roleta da sorte.';

    if (showcase) showcase.classList.add('show');
    if (btnPlay) {
      btnPlay.style.display = 'block';
      btnPlay.onclick = () => {
        window.quizGame.startQuickMatch(slice.id, slice.mult);
      };
    }
  }

  // --- GAMEPLAY RENDERING ---

  renderQuestion(q, idx, total, combo) {
    const catData = CATEGORIES[q.category] || { name: 'Geral', icon: '❓', color: '#3B82F6' };

    // Category badge
    const catBadge = document.getElementById('game-cat-badge');
    if (catBadge) {
      catBadge.innerHTML = `<span>${catData.icon}</span> <span>${catData.name}</span>`;
      catBadge.style.borderColor = catData.color;
    }

    // Question number
    const progressEl = document.getElementById('game-progress-num');
    if (progressEl) {
      progressEl.innerText = `${idx + 1}/${total}`;
    }

    // Combo banner
    const comboEl = document.getElementById('combo-banner');
    if (comboEl) {
      if (combo >= 2) {
        comboEl.classList.add('active');
        comboEl.innerHTML = `🔥 COMBO x${combo}! Multiplicador ativado!`;
      } else {
        comboEl.classList.remove('active');
      }
    }

    // Question text
    const textEl = document.getElementById('question-text');
    if (textEl) {
      textEl.innerText = q.question;
    }

    // Options cards
    const grid = document.getElementById('answers-grid');
    if (grid) {
      grid.innerHTML = '';
      const letters = ['A', 'B', 'C', 'D'];
      q.options.forEach((opt, optIdx) => {
        const card = document.createElement('div');
        card.className = 'answer-card';
        card.innerHTML = `
          <div class="answer-letter">${letters[optIdx]}</div>
          <div class="answer-text">${opt}</div>
        `;
        card.onclick = () => window.quizGame.handleAnswer(optIdx);
        grid.appendChild(card);
      });
    }

    this.updatePowerupDockCounts();
  }

  updatePowerupDockCounts() {
    const inv = window.gameStorage.data.inventory;
    const setBadge = (id, count) => {
      const el = document.getElementById(id);
      if (el) el.innerText = count || 0;
    };
    setBadge('badge-pu-time', inv.timePlus);
    setBadge('badge-pu-fifty', inv.fiftyFifty);
    setBadge('badge-pu-freeze', inv.freeze);
    setBadge('badge-pu-swap', inv.swap);
    setBadge('badge-pu-shield', inv.secondChance);
    setBadge('badge-pu-hint', inv.hint);
  }

  renderResults(results) {
    this.switchScreen('results');

    // Title
    const titleEl = document.getElementById('results-title');
    if (titleEl) {
      if (results.accuracy >= 60) {
        titleEl.className = 'victory-title';
        titleEl.innerText = '🎉 VITÓRIA!';
      } else {
        titleEl.className = 'defeat-title';
        titleEl.innerText = '💪 BOA TENTATIVA!';
      }
    }

    // Stars
    const star1 = document.getElementById('star-1');
    const star2 = document.getElementById('star-2');
    const star3 = document.getElementById('star-3');
    [star1, star2, star3].forEach(s => s && s.classList.remove('earned'));

    setTimeout(() => { if (results.stars >= 1 && star1) star1.classList.add('earned'); }, 300);
    setTimeout(() => { if (results.stars >= 2 && star2) star2.classList.add('earned'); }, 600);
    setTimeout(() => { if (results.stars >= 3 && star3) star3.classList.add('earned'); }, 900);

    // Stats
    const scoreEl = document.getElementById('res-score');
    const correctEl = document.getElementById('res-correct');
    const accEl = document.getElementById('res-acc');
    const coinsEl = document.getElementById('res-coins');
    const xpEl = document.getElementById('res-xp');

    if (scoreEl) scoreEl.innerText = results.score;
    if (correctEl) correctEl.innerText = `${results.correctCount}/${results.totalQuestions}`;
    if (accEl) accEl.innerText = `${results.accuracy}%`;
    if (coinsEl) coinsEl.innerText = `+${results.earnedCoins} Moedas`;
    if (xpEl) xpEl.innerText = `+${results.earnedXp} XP`;

    // Dynamic Action Buttons (Continuar Jogando vs Próxima Fase vs Repetir)
    const actionsContainer = document.querySelector('.results-actions');
    if (actionsContainer) {
      actionsContainer.innerHTML = '';

      if (results.mode === 'campaign') {
        const isVictory = results.accuracy >= 60;
        
        if (isVictory) {
          // Primary: Continuar Jogando / Próxima Fase
          const continueBtn = document.createElement('button');
          continueBtn.className = 'btn-3d btn-giant btn-success';
          continueBtn.innerHTML = '▶️ CONTINUAR JOGANDO (PRÓXIMA FASE)';
          continueBtn.onclick = () => {
            window.soundEngine.playPop();
            window.quizGame.nextCampaignLevel();
          };
          actionsContainer.appendChild(continueBtn);

          // Secondary: Jogar Novamente (Repetir para 3 estrelas)
          const retryBtn = document.createElement('button');
          retryBtn.className = 'btn-3d btn-warning';
          retryBtn.innerHTML = '🔄 REPETIR ESTA FASE';
          retryBtn.onclick = () => {
            window.soundEngine.playPop();
            window.quizGame.retryMatch();
          };
          actionsContainer.appendChild(retryBtn);

        } else {
          // Primary: Continuar Jogando / Tentar Novamente
          const continueBtn = document.createElement('button');
          continueBtn.className = 'btn-3d btn-giant btn-success';
          continueBtn.innerHTML = '▶️ CONTINUAR JOGANDO (TENTAR DE NOVO)';
          continueBtn.onclick = () => {
            window.soundEngine.playPop();
            window.quizGame.retryMatch();
          };
          actionsContainer.appendChild(continueBtn);
        }

        const mapBtn = document.createElement('button');
        mapBtn.className = 'btn-3d btn-primary';
        mapBtn.innerHTML = '🗺️ MAPA DA CAMPANHA';
        mapBtn.onclick = () => {
          window.soundEngine.playClick();
          this.switchScreen('campaign');
        };
        actionsContainer.appendChild(mapBtn);

      } else {
        // Quick Quiz / Wheel Mode
        const continueBtn = document.createElement('button');
        continueBtn.className = 'btn-3d btn-giant btn-success';
        continueBtn.innerHTML = '▶️ CONTINUAR JOGANDO';
        continueBtn.onclick = () => {
          window.soundEngine.playPop();
          window.quizGame.playAgain();
        };
        actionsContainer.appendChild(continueBtn);

        const menuBtn = document.createElement('button');
        menuBtn.className = 'btn-3d btn-primary';
        menuBtn.innerHTML = '🏠 MENU PRINCIPAL';
        menuBtn.onclick = () => {
          window.soundEngine.playClick();
          this.switchScreen('menu');
        };
        actionsContainer.appendChild(menuBtn);
      }
    }

    // Trigger Level Up Modal if leveled up
    if (results.leveledUp) {
      setTimeout(() => {
        this.showLevelUpModal(window.gameStorage.data.level);
      }, 1200);
    }
  }

  showLevelUpModal(newLevel) {
    window.soundEngine.playLevelUp();
    window.particleEngine.createConfetti(window.innerWidth / 2, window.innerHeight / 2, 100);

    const modal = document.getElementById('level-up-modal');
    const lvlNum = document.getElementById('level-up-number-text');
    if (lvlNum) lvlNum.innerText = `NÍVEL ${newLevel}`;
    if (modal) modal.classList.add('active');
  }

  closeLevelUpModal() {
    window.soundEngine.playClick();
    const modal = document.getElementById('level-up-modal');
    if (modal) modal.classList.remove('active');
    this.updateHUD();
  }

  // --- CAMPAIGN MAP ---

  renderCampaignMap() {
    const data = window.gameStorage.data;
    const currentChapter = this.campaignCurrentChapter;

    const chapterTitles = {
      1: 'Começando a Jornada',
      2: 'Explorador do Mundo (Geografia)',
      3: 'Laboratório Quântico (Ciência)',
      4: 'Impérios do Passado (História)',
      5: 'Arena dos Campeões (Esportes)',
      6: 'Palácio das Artes (Cultura)',
      7: 'Enigmas & Mistérios',
      8: 'Mestre Supremo do Quiz'
    };

    const titleEl = document.getElementById('chapter-title-text');
    const numEl = document.getElementById('chapter-num-text');
    const starsEl = document.getElementById('campaign-total-stars');

    if (titleEl) titleEl.innerText = chapterTitles[currentChapter] || `Capítulo ${currentChapter}`;
    if (numEl) numEl.innerText = `Capítulo ${currentChapter} de 8`;

    // Calculate total campaign stars
    let totalStars = 0;
    Object.values(data.campaign.levels).forEach(l => totalStars += (l.stars || 0));
    if (starsEl) starsEl.innerText = `⭐ ${totalStars}`;

    // Render Nodes (5 levels per chapter)
    const mapScroll = document.getElementById('campaign-map-scroll');
    if (!mapScroll) return;
    mapScroll.innerHTML = '';

    const alignClasses = ['center', 'shift-left', 'center', 'shift-right', 'center'];

    for (let lvl = 1; lvl <= 5; lvl++) {
      const key = `${currentChapter}-${lvl}`;
      const levelData = data.campaign.levels[key] || { stars: 0 };
      const isUnlocked = (currentChapter < data.campaign.unlockedChapter) ||
                         (currentChapter === data.campaign.unlockedChapter && lvl <= data.campaign.unlockedLevel);
      const isCurrent = (currentChapter === data.campaign.unlockedChapter && lvl === data.campaign.unlockedLevel);

      const nodeWrap = document.createElement('div');
      nodeWrap.className = `level-node-wrap ${alignClasses[(lvl - 1) % alignClasses.length]}`;

      let nodeClass = 'locked';
      if (isCurrent) nodeClass = 'current';
      else if (isUnlocked) nodeClass = 'unlocked';

      nodeWrap.innerHTML = `
        <div class="level-node ${nodeClass}">
          ${isUnlocked ? lvl : '🔒'}
        </div>
        <div class="node-stars">
          <span class="node-star ${levelData.stars >= 1 ? 'active' : ''}">★</span>
          <span class="node-star ${levelData.stars >= 2 ? 'active' : ''}">★</span>
          <span class="node-star ${levelData.stars >= 3 ? 'active' : ''}">★</span>
        </div>
      `;

      if (isUnlocked) {
        nodeWrap.onclick = () => {
          window.soundEngine.playPop();
          window.quizGame.startCampaignMatch(currentChapter, lvl);
        };
      } else {
        nodeWrap.onclick = () => {
          window.soundEngine.playClick();
          this.showToast('Complete as fases anteriores para desbloquear!', '#EF4444');
        };
      }

      mapScroll.appendChild(nodeWrap);

      // Milestone Chest after level 3
      if (lvl === 3) {
        const chestNode = document.createElement('div');
        chestNode.className = 'campaign-chest-node';
        chestNode.innerHTML = `
          <div class="campaign-chest-icon">🎁</div>
          <div class="campaign-chest-info">
            <h4>Baú de Marco do Capítulo</h4>
            <span>Conquiste 3 estrelas para bônus</span>
          </div>
        `;
        chestNode.onclick = () => {
          window.soundEngine.playPop();
          this.showToast('Recompensa do Capítulo disponível ao vencer a fase!', '#F59E0B');
        };
        mapScroll.appendChild(chestNode);
      }
    }
  }

  nextChapter() {
    if (this.campaignCurrentChapter < 8) {
      window.soundEngine.playClick();
      this.campaignCurrentChapter++;
      this.renderCampaignMap();
    }
  }

  prevChapter() {
    if (this.campaignCurrentChapter > 1) {
      window.soundEngine.playClick();
      this.campaignCurrentChapter--;
      this.renderCampaignMap();
    }
  }

  // --- SHOP RENDERING ---

  renderShop(tab = 'powerups') {
    const grid = document.getElementById('shop-items-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const inv = window.gameStorage.data.inventory;

    if (tab === 'powerups') {
      const items = [
        { id: 'timePlus', name: '+10 Segundos', svg: window.GAME_ASSETS.puHourglass, price: 60, desc: 'Adiciona 10s ao temporizador.' },
        { id: 'fiftyFifty', name: '50 / 50', svg: window.GAME_ASSETS.puTarget, price: 90, desc: 'Elimina 2 alternativas erradas.' },
        { id: 'freeze', name: 'Congelar', svg: window.GAME_ASSETS.puFreeze, price: 80, desc: 'Pausa o tempo por 6 segundos.' },
        { id: 'swap', name: 'Trocar Questão', svg: window.GAME_ASSETS.puSwap, price: 100, desc: 'Substitui a pergunta atual.' },
        { id: 'secondChance', name: 'Segunda Chance', svg: window.GAME_ASSETS.puShield, price: 140, desc: 'Salva você de um erro.' },
        { id: 'hint', name: 'Dica Especial', svg: window.GAME_ASSETS.puHint, price: 70, desc: 'Mostra uma pista sobre a resposta.' }
      ];

      items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'shop-item-card';
        card.innerHTML = `
          <div class="icon-badge-lg">${item.svg}</div>
          <div class="shop-item-name" style="margin-top:6px;">${item.name}</div>
          <div class="shop-item-desc">${item.desc}</div>
          <div class="shop-item-inventory">No inventário: ${inv[item.id] || 0}</div>
          <button class="btn-3d btn-warning shop-buy-btn">
            <span class="icon-inline" style="width:18px;height:18px;">${window.GAME_ASSETS.coin}</span> ${item.price}
          </button>
        `;
        card.querySelector('button').onclick = () => this.buyPowerup(item.id, item.price);
        grid.appendChild(card);
      });

    } else if (tab === 'cosmetics') {
      const avatars = [
        { key: 'avatarFox', name: 'Raposa Astuta', price: 0 },
        { key: 'avatarPanda', name: 'Panda Zen', price: 0 },
        { key: 'avatarLion', name: 'Leão Rei', price: 300 },
        { key: 'avatarRobot', name: 'Cyborg 3000', price: 450 },
        { key: 'avatarWizard', name: 'Mago Arcano', price: 600 },
        { key: 'avatarQueen', name: 'Rainha do Saber', price: 1000 }
      ];

      avatars.forEach(av => {
        const unlocked = window.gameStorage.data.unlockedAvatars.includes(av.key);
        const equipped = window.gameStorage.data.avatar === av.key;

        const card = document.createElement('div');
        card.className = `shop-item-card ${equipped ? 'equipped' : ''}`;
        card.innerHTML = `
          <div class="icon-badge-lg">${window.GAME_ASSETS[av.key]}</div>
          <div class="shop-item-name" style="margin-top:6px;">${av.name}</div>
          <div class="shop-item-desc">${unlocked ? (equipped ? 'Em uso' : 'Desbloqueado') : 'Avatar exclusivo'}</div>
          <button class="btn-3d ${equipped ? 'btn-success' : (unlocked ? 'btn-primary' : 'btn-warning')} shop-buy-btn">
            ${equipped ? 'EQUIPADO' : (unlocked ? 'EQUIPAR' : `<span class="icon-inline" style="width:16px;height:16px;">${window.GAME_ASSETS.coin}</span> ${av.price}`)}
          </button>
        `;

        card.querySelector('button').onclick = () => {
          if (unlocked) {
            window.soundEngine.playPop();
            window.gameStorage.data.avatar = av.key;
            window.gameStorage.save();
            this.updateHUD();
            this.renderShop('cosmetics');
          } else {
            if (window.gameStorage.spendCoins(av.price)) {
              window.soundEngine.playCoin();
              window.gameStorage.data.unlockedAvatars.push(av.key);
              window.gameStorage.data.avatar = av.key;
              window.gameStorage.save();
              this.updateHUD();
              this.renderShop('cosmetics');
              this.showToast('Avatar desbloqueado!', '#10B981');
            } else {
              this.showToast('Moedas insuficientes!', '#EF4444');
            }
          }
        };

        grid.appendChild(card);
      });

    } else if (tab === 'packs') {
      if (this.packInterval) clearInterval(this.packInterval);

      const packs = [
        {
          id: 'pack-starter',
          name: 'Pacote Estrategista',
          svg: window.GAME_ASSETS.chestCommon,
          priceCoins: 180,
          cooldownMs: 4 * 60 * 60 * 1000, // 4 hours
          desc: '+2x Ampulheta (+10s), +2x 50/50, +1x Congelar e +80 XP',
          rewards: {
            powerups: { timePlus: 2, fiftyFifty: 2, freeze: 1 },
            xp: 80
          }
        },
        {
          id: 'pack-pro',
          name: 'Mega Kit Competidor',
          svg: window.GAME_ASSETS.chestRare,
          priceCoins: 450,
          cooldownMs: 8 * 60 * 60 * 1000, // 8 hours
          desc: '+3x Todos os 6 Power-ups, +1x Baú Raro e +200 XP',
          rewards: {
            powerups: { timePlus: 3, fiftyFifty: 3, freeze: 3, swap: 3, secondChance: 3, hint: 3 },
            chests: { rare: 1 },
            xp: 200
          }
        },
        {
          id: 'pack-legendary',
          name: 'Cofre Lendário da Arena',
          svg: window.GAME_ASSETS.chestLegendary,
          priceCoins: 850,
          cooldownMs: 24 * 60 * 60 * 1000, // 24 hours
          desc: '+5x Todos os 6 Power-ups, +1x Baú Lendário, +2x Giros e +500 XP',
          rewards: {
            powerups: { timePlus: 5, fiftyFifty: 5, freeze: 5, swap: 5, secondChance: 5, hint: 5 },
            chests: { legendary: 1 },
            spins: 2,
            xp: 500
          }
        }
      ];

      const renderPackCards = () => {
        grid.innerHTML = '';
        const now = Date.now();

        packs.forEach(p => {
          const cooldownEnd = (window.gameStorage.data.packCooldowns && window.gameStorage.data.packCooldowns[p.id]) || 0;
          const remaining = Math.max(0, cooldownEnd - now);
          const isOnCooldown = remaining > 0;

          const formatTimer = (ms) => {
            const totalSec = Math.floor(ms / 1000);
            const hrs = String(Math.floor(totalSec / 3600)).padStart(2, '0');
            const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
            const secs = String(totalSec % 60).padStart(2, '0');
            return `${hrs}:${mins}:${secs}`;
          };

          const card = document.createElement('div');
          card.className = `shop-item-card ${isOnCooldown ? 'cooldown-active' : ''}`;
          card.innerHTML = `
            <div class="icon-badge-lg">${p.svg}</div>
            <div class="shop-item-name" style="margin-top:6px;">${p.name}</div>
            <div class="shop-item-desc">${p.desc}</div>
            <div class="shop-item-inventory" style="color:${isOnCooldown ? '#F87171' : 'var(--green-light)'}; font-weight:800;">
              ${isOnCooldown ? `⏳ Limite: Disponível em ${formatTimer(remaining)}` : '✓ Disponível para compra!'}
            </div>
            <button class="btn-3d ${isOnCooldown ? 'btn-primary' : 'btn-warning'} shop-buy-btn" ${isOnCooldown ? 'disabled style="opacity:0.6; cursor:not-allowed;"' : ''}>
              ${isOnCooldown ? `⏳ ${formatTimer(remaining)}` : `<span class="icon-inline" style="width:16px;height:16px;">${window.GAME_ASSETS.coin}</span> ${p.priceCoins} Moedas`}
            </button>
          `;

          if (!isOnCooldown) {
            card.querySelector('button').onclick = () => {
              const res = window.gameStorage.buyPack(p);
              if (res.success) {
                window.soundEngine.playFanfare();
                window.particleEngine.createConfetti(window.innerWidth / 2, window.innerHeight / 2, 70);
                this.updateHUD();
                this.updatePowerupDockCounts();
                renderPackCards();
                this.showToast(`🎉 ${p.name} adquirido!`, '#10B981');
              } else if (res.reason === 'cooldown') {
                this.showToast('Limite diário ativo para este pacote!', '#EF4444');
              } else {
                window.soundEngine.playWrong();
                this.showToast('Moedas insuficientes! Jogue partidas para ganhar mais.', '#EF4444');
              }
            };
          }

          grid.appendChild(card);
        });
      };

      renderPackCards();

      // Live countdown updater every second
      this.packInterval = setInterval(() => {
        if (this.currentScreen !== 'shop') {
          clearInterval(this.packInterval);
          return;
        }
        renderPackCards();
      }, 1000);
    }
  }

  buyPowerup(id, price) {
    if (window.gameStorage.spendCoins(price)) {
      window.soundEngine.playCoin();
      window.gameStorage.addPowerup(id, 1);
      this.updateHUD();
      this.renderShop('powerups');
      this.showToast('Item comprado com sucesso!', '#10B981');
    } else {
      window.soundEngine.playWrong();
      this.showToast('Moedas insuficientes!', '#EF4444');
    }
  }

  showBuyPrompt(id) {
    const prices = { timePlus: 60, fiftyFifty: 90, freeze: 80, swap: 100, secondChance: 140, hint: 70 };
    const price = prices[id] || 80;
    if (window.gameStorage.spendCoins(price)) {
      window.soundEngine.playCoin();
      window.gameStorage.addPowerup(id, 1);
      this.updateHUD();
      this.updatePowerupDockCounts();
      this.showToast(`Item comprado por 🪙 ${price}!`, '#10B981');
    } else {
      this.showToast('Você não tem este power-up nem moedas suficientes!', '#EF4444');
    }
  }

  showHintModal(hintText) {
    const modal = document.getElementById('hint-modal');
    const textEl = document.getElementById('hint-modal-text');
    if (textEl) textEl.innerText = hintText;
    if (modal) modal.classList.add('active');
  }

  closeHintModal() {
    window.soundEngine.playClick();
    const modal = document.getElementById('hint-modal');
    if (modal) modal.classList.remove('active');
  }

  // --- CHESTS & UNBOXING ---

  renderChests() {
    const data = window.gameStorage.data;
    const grid = document.getElementById('chests-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const chestTypes = [
      { id: 'common', name: 'Baú Comum', svg: window.GAME_ASSETS.chestCommon, count: data.chests.common, desc: '60-110 moedas + Power-ups comuns' },
      { id: 'rare', name: 'Baú Raro', svg: window.GAME_ASSETS.chestRare, count: data.chests.rare, desc: '150-250 moedas + 50/50 e Congelar' },
      { id: 'epic', name: 'Baú Épico', svg: window.GAME_ASSETS.chestEpic, count: data.chests.epic, desc: '350-550 moedas + Troca e 2ª Chance' },
      { id: 'legendary', name: 'Baú Lendário', svg: window.GAME_ASSETS.chestLegendary, count: data.chests.legendary, desc: '800-1200 moedas + Dicas e Escudos' }
    ];

    chestTypes.forEach(c => {
      const card = document.createElement('div');
      card.className = `chest-card ${c.id}`;
      card.innerHTML = `
        <div class="chest-count-badge">${c.count} disponíveis</div>
        <div class="icon-chest-card">${c.svg}</div>
        <div class="chest-type-name">${c.name}</div>
        <div class="chest-contents-desc">${c.desc}</div>
        <button class="btn-3d ${c.count > 0 ? 'btn-warning' : 'btn-primary'} shop-buy-btn" ${c.count === 0 ? 'disabled style="opacity:0.5;"' : ''}>
          ${c.count > 0 ? 'ABRIR' : 'COMPRAR 🪙 250'}
        </button>
      `;

      card.querySelector('button').onclick = () => {
        if (c.count > 0) {
          this.startUnboxingCeremony(c.id);
        } else {
          if (window.gameStorage.spendCoins(250)) {
            window.soundEngine.playCoin();
            window.gameStorage.data.chests[c.id]++;
            window.gameStorage.save();
            this.updateHUD();
            this.renderChests();
            this.showToast('Baú adquirido!', '#10B981');
          } else {
            this.showToast('Moedas insuficientes!', '#EF4444');
          }
        }
      };

      grid.appendChild(card);
    });
  }

  startUnboxingCeremony(type) {
    window.soundEngine.playChestRumble();
    const modal = document.getElementById('unboxing-modal');
    const animEl = document.getElementById('unboxing-chest-anim');
    const lootContainer = document.getElementById('loot-cards-container');
    const btnCollect = document.getElementById('btn-collect-loot');

    const chestSvgs = {
      common: window.GAME_ASSETS.chestCommon,
      rare: window.GAME_ASSETS.chestRare,
      epic: window.GAME_ASSETS.chestEpic,
      legendary: window.GAME_ASSETS.chestLegendary
    };

    if (animEl) {
      animEl.innerHTML = `<div class="icon-chest-unboxing">${chestSvgs[type] || window.GAME_ASSETS.chestCommon}</div>`;
      animEl.className = 'unboxing-chest-anim shake';
    }
    if (lootContainer) lootContainer.innerHTML = '';
    if (btnCollect) btnCollect.style.display = 'none';

    if (modal) modal.classList.add('active');

    setTimeout(() => {
      const drops = window.gameStorage.openChest(type);
      if (!drops) return;

      window.soundEngine.playChestOpen();
      window.particleEngine.createConfetti(window.innerWidth / 2, window.innerHeight / 2, 70);

      if (animEl) {
        animEl.className = 'unboxing-chest-anim';
        animEl.innerHTML = `<div class="icon-badge-lg">${window.GAME_ASSETS.trophy}</div>`;
      }

      if (lootContainer) {
        // Coin card
        const coinCard = document.createElement('div');
        coinCard.className = 'loot-card';
        coinCard.innerHTML = `<div class="icon-badge-md">${window.GAME_ASSETS.coin}</div><div class="loot-text">+${drops.coins}</div>`;
        lootContainer.appendChild(coinCard);

        // XP card
        const xpCard = document.createElement('div');
        xpCard.className = 'loot-card';
        xpCard.innerHTML = `<div class="icon-badge-md">${window.GAME_ASSETS.energy}</div><div class="loot-text">+${drops.xp} XP</div>`;
        lootContainer.appendChild(xpCard);

        // Power-ups
        drops.powerups.forEach(p => {
          const puNames = { timePlus: '+10s', fiftyFifty: '50/50', freeze: 'Gelo', swap: 'Troca', secondChance: 'Escudo', hint: 'Dica' };
          const puSvgs = {
            timePlus: window.GAME_ASSETS.puHourglass,
            fiftyFifty: window.GAME_ASSETS.puTarget,
            freeze: window.GAME_ASSETS.puFreeze,
            swap: window.GAME_ASSETS.puSwap,
            secondChance: window.GAME_ASSETS.puShield,
            hint: window.GAME_ASSETS.puHint
          };

          const puCard = document.createElement('div');
          puCard.className = 'loot-card';
          puCard.innerHTML = `<div class="icon-badge-md">${puSvgs[p.type] || window.GAME_ASSETS.energy}</div><div class="loot-text">x${p.count} ${puNames[p.type] || ''}</div>`;
          lootContainer.appendChild(puCard);
        });
      }

      if (btnCollect) {
        btnCollect.style.display = 'block';
        btnCollect.onclick = () => {
          window.soundEngine.playClick();
          modal.classList.remove('active');
          this.updateHUD();
          this.renderChests();
        };
      }
    }, 1200);
  }

  // --- MISSIONS SCREEN ---

  renderMissionsList() {
    const list = document.getElementById('missions-list');
    if (!list) return;
    list.innerHTML = '';

    window.gameStorage.data.missions.forEach(m => {
      const card = document.createElement('div');
      card.className = 'mission-card';

      const progressPercent = Math.min(100, (m.progress / m.target) * 100);

      card.innerHTML = `
        <div class="mission-info">
          <div class="mission-text">${m.text}</div>
          <div class="mission-reward-preview">
            <span>🪙 +${m.rewardCoins}</span>
            <span>⭐ +${m.rewardXp} XP</span>
          </div>
          <div class="mission-progress-bar">
            <div class="mission-progress-fill" style="width: ${progressPercent}%;"></div>
          </div>
        </div>
        <button class="btn-3d ${m.claimed ? 'btn-primary' : (m.completed ? 'btn-success' : 'btn-warning')}"
          style="padding: 10px 14px; font-size: 13px;"
          ${m.claimed || !m.completed ? 'disabled' : ''}>
          ${m.claimed ? 'RESGATADO' : (m.completed ? 'COLETAR' : `${m.progress}/${m.target}`)}
        </button>
      `;

      if (m.completed && !m.claimed) {
        card.querySelector('button').onclick = () => {
          const res = window.gameStorage.claimMission(m.id);
          if (res) {
            window.soundEngine.playCoin();
            window.particleEngine.createConfetti(window.innerWidth / 2, window.innerHeight / 2, 50);
            this.updateHUD();
            this.renderMissionsList();
            this.showToast('Recompensa de missão coletada!', '#10B981');
            if (res.lvlUp) this.showLevelUpModal(window.gameStorage.data.level);
          }
        };
      }

      list.appendChild(card);
    });
  }

  // --- CALENDAR 7-DAYS ---

  renderCalendar() {
    const grid = document.getElementById('calendar-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const rewards = [
      { day: 1, icon: '🪙', val: '100 Moedas' },
      { day: 2, icon: '🪙', val: '200 Moedas' },
      { day: 3, icon: '🎯', val: '2x 50/50' },
      { day: 4, icon: '🪙', val: '350 Moedas' },
      { day: 5, icon: '🎡', val: '2x Giros' },
      { day: 6, icon: '🎁', val: 'Baú Raro' },
      { day: 7, icon: '👑', val: 'Baú Lendário + 1000 Moedas' }
    ];

    const calData = window.gameStorage.data.dailyCalendar;

    rewards.forEach(r => {
      const isClaimed = calData.claimedDays.includes(r.day);
      const isCurrent = (!isClaimed && calData.claimedDays.length === r.day - 1);

      const card = document.createElement('div');
      card.className = `calendar-day-card ${r.day === 7 ? 'day-7' : ''} ${isClaimed ? 'claimed' : ''} ${isCurrent ? 'current' : ''}`;
      card.innerHTML = `
        <div class="day-title">DIA ${r.day}</div>
        <div class="day-reward-icon">${r.icon}</div>
        <div class="day-reward-val">${r.val}</div>
      `;
      grid.appendChild(card);
    });

    const btnClaim = document.getElementById('btn-claim-daily');
    const canClaim = calData.claimedDays.length < 7;
    if (btnClaim) {
      btnClaim.disabled = !canClaim;
      btnClaim.onclick = () => this.claimDailyReward();
    }
  }

  claimDailyReward() {
    const calData = window.gameStorage.data.dailyCalendar;
    const currentDay = calData.claimedDays.length + 1;
    if (currentDay > 7) return;

    calData.claimedDays.push(currentDay);
    window.soundEngine.playFanfare();
    window.particleEngine.createConfetti(window.innerWidth / 2, window.innerHeight / 2, 80);

    if (currentDay === 1) window.gameStorage.addCoins(100);
    else if (currentDay === 2) window.gameStorage.addCoins(200);
    else if (currentDay === 3) window.gameStorage.addPowerup('fiftyFifty', 2);
    else if (currentDay === 4) window.gameStorage.addCoins(350);
    else if (currentDay === 5) window.gameStorage.data.spins += 2;
    else if (currentDay === 6) window.gameStorage.data.chests.rare++;
    else if (currentDay === 7) {
      window.gameStorage.addCoins(1000);
      window.gameStorage.data.chests.legendary++;
    }

    window.gameStorage.save();
    this.updateHUD();
    this.renderCalendar();
    this.showToast(`Recompensa do Dia ${currentDay} resgatada!`, '#10B981');
  }

  // --- RANKING ---

  renderRanking() {
    const list = document.getElementById('ranking-list');
    if (!list) return;
    list.innerHTML = '';

    const bots = [
      { name: 'Dr. Sofia Einstein', avatar: '🧙‍♀️', score: 3420 },
      { name: 'Lucas QuizMaster', avatar: '🦁', score: 2890 },
      { name: 'Beatriz Curiosa', avatar: '🦊', score: 2150 },
      { name: 'Gabriel Saber', avatar: '🤖', score: 1840 },
      { name: 'Mariana Geek', avatar: '🐼', score: 1420 },
      { name: 'Felipe Estrategista', avatar: '🐱', score: 1100 }
    ];

    // Add Player
    const playerEntry = {
      name: window.gameStorage.data.name + ' (Você)',
      avatar: window.gameStorage.data.avatar,
      score: window.gameStorage.data.weeklyScore,
      isMe: true
    };
    bots.push(playerEntry);
    bots.sort((a, b) => b.score - a.score);

    // Podium
    const p1 = bots[0] || {};
    const p2 = bots[1] || {};
    const p3 = bots[2] || {};

    const getAvatarSvg = (av) => {
      const avMap = {
        '🦊': 'avatarFox', 'avatarFox': 'avatarFox',
        '🦁': 'avatarLion', 'avatarLion': 'avatarLion',
        '🤖': 'avatarRobot', 'avatarRobot': 'avatarRobot',
        '🐼': 'avatarPanda', 'avatarPanda': 'avatarPanda',
        '🧙‍♀️': 'avatarWizard', '🧙‍♂️': 'avatarWizard', 'avatarWizard': 'avatarWizard',
        '👑': 'avatarQueen', 'avatarQueen': 'avatarQueen'
      };
      const k = avMap[av] || 'avatarFox';
      return `<div style="width:100%;height:100%;">${window.GAME_ASSETS[k] || av}</div>`;
    };

    const fillPodium = (num, entry) => {
      const name = document.getElementById(`podium-${num}-name`);
      const score = document.getElementById(`podium-${num}-score`);
      const av = document.getElementById(`podium-${num}-av`);
      if (name) name.innerText = entry.name;
      if (score) score.innerText = `${entry.score} pts`;
      if (av) av.innerHTML = getAvatarSvg(entry.avatar);
    };

    fillPodium(1, p1);
    fillPodium(2, p2);
    fillPodium(3, p3);

    // Render list (Rank 4+)
    bots.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = `ranking-item ${item.isMe ? 'is-me' : ''}`;
      card.innerHTML = `
        <div class="ranking-left">
          <div class="ranking-pos">#${idx + 1}</div>
          <div style="width:32px;height:32px;">${getAvatarSvg(item.avatar)}</div>
          <div style="font-size:14px; font-weight:800;">${item.name}</div>
        </div>
        <div style="font-size:14px; font-weight:900; color:var(--yellow);">${item.score} pts</div>
      `;
      list.appendChild(card);
    });
  }

  // --- PROFILE ---

  renderProfile() {
    const data = window.gameStorage.data;
    const stats = data.stats;

    const avLarge = document.getElementById('profile-avatar-large');
    const nameEl = document.getElementById('profile-name-val');
    const lvlEl = document.getElementById('profile-lvl-val');

    if (avLarge) {
      const avMap = {
        '🦊': 'avatarFox', 'avatarFox': 'avatarFox',
        '🦁': 'avatarLion', 'avatarLion': 'avatarLion',
        '🤖': 'avatarRobot', 'avatarRobot': 'avatarRobot',
        '🐼': 'avatarPanda', 'avatarPanda': 'avatarPanda',
        '🧙‍♂️': 'avatarWizard', 'avatarWizard': 'avatarWizard',
        '👑': 'avatarQueen', 'avatarQueen': 'avatarQueen'
      };
      const k = avMap[data.avatar] || 'avatarFox';
      avLarge.innerHTML = window.GAME_ASSETS[k] || data.avatar;
    }
    if (nameEl) nameEl.innerText = data.name;
    if (lvlEl) lvlEl.innerText = `Nível ${data.level} — Campeão do Conhecimento`;

    const totalQuestions = stats.questionsAnswered || 1;
    const acc = Math.round((stats.questionsCorrect / totalQuestions) * 100);

    const setStat = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.innerText = val;
    };

    setStat('stat-games-played', stats.gamesPlayed);
    setStat('stat-win-rate', `${acc}%`);
    setStat('stat-max-combo', `x${stats.maxCombo}`);
    setStat('stat-total-coins', stats.totalCoinsEarned);
  }

  // --- TUTORIAL ONBOARDING ---

  showTutorial() {
    const modal = document.getElementById('tutorial-modal');
    if (modal) modal.classList.add('active');
  }

  closeTutorial() {
    window.soundEngine.playPop();
    window.gameStorage.data.tutorialCompleted = true;
    window.gameStorage.save();
    const modal = document.getElementById('tutorial-modal');
    if (modal) modal.classList.remove('active');
  }

  // --- SUPPORT / DONATION MODAL ---

  showSupportModal() {
    window.soundEngine.playPop();
    const modal = document.getElementById('support-modal');
    if (modal) modal.classList.add('active');
  }

  closeSupportModal() {
    window.soundEngine.playClick();
    const modal = document.getElementById('support-modal');
    if (modal) modal.classList.remove('active');
  }

  copyPixCode() {
    const pixCode = '00020101021126420014br.gov.bcb.pix0120olirumdev1@gmail.com5204000053039865802BR5918MURILO SILVA - PIJ6008BRASILIA62070503***630432FF';
    
    // Fallback clipboard method
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(pixCode).catch(() => {
        this.fallbackCopyText(pixCode);
      });
    } else {
      this.fallbackCopyText(pixCode);
    }

    window.soundEngine.playCoin();
    window.particleEngine.createConfetti(window.innerWidth / 2, window.innerHeight / 2, 70);

    const btn = document.getElementById('btn-copy-pix-code');
    if (btn) {
      const originalText = btn.innerHTML;
      btn.innerHTML = '✓ CÓDIGO PIX COPIADO!';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.classList.remove('copied');
      }, 2500);
    }

    this.showToast('❤️ Código Pix copiado! Muito obrigado pelo apoio!', '#EC4899');
  }

  fallbackCopyText(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
    } catch (err) {
      console.error('Fallback copy error', err);
    }
    document.body.removeChild(textArea);
  }

  // --- GAME GUIDE & ENCYCLOPEDIA MODAL ---

  showGuideModal(tab = 'powerups') {
    window.soundEngine.playPop();
    const modal = document.getElementById('guide-modal');
    if (modal) modal.classList.add('active');
    this.renderGuide(tab);
  }

  closeGuideModal() {
    window.soundEngine.playClick();
    const modal = document.getElementById('guide-modal');
    if (modal) modal.classList.remove('active');
  }

  renderGuide(tab = 'powerups') {
    const content = document.getElementById('guide-content-area');
    if (!content) return;
    content.innerHTML = '';

    // Update tabs
    const tabBtns = document.querySelectorAll('.guide-tab-btn');
    tabBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.guidetab === tab);
    });

    if (tab === 'powerups') {
      const items = [
        {
          title: 'Ampulheta Mágica (+10s)',
          svg: window.GAME_ASSETS.puHourglass,
          desc: 'Adiciona instantaneamente +10 segundos ao cronômetro da pergunta atual.',
          tip: '💡 Dica: Use quando estiver em dúvida em perguntas difíceis para pensar com mais calma.'
        },
        {
          title: 'Mira Laser (50 / 50)',
          svg: window.GAME_ASSETS.puTarget,
          desc: 'Elimina 2 alternativas incorretas da tela, deixando apenas 2 opções para escolha.',
          tip: '💡 Dica: Aumenta suas chances de acerto para 50% em momentos decisivos.'
        },
        {
          title: 'Cristal de Gelo (Congelar Tempo)',
          svg: window.GAME_ASSETS.puFreeze,
          desc: 'Pausa completamente a contagem regressiva por 6 segundos.',
          tip: '💡 Dica: O temporizador fica com um brilho azul glacial enquanto estiver congelado.'
        },
        {
          title: 'Portal Dimensional (Trocar Pergunta)',
          svg: window.GAME_ASSETS.puSwap,
          desc: 'Substitui a questão atual por outra totalmente nova do mesmo tema sem perder tempo.',
          tip: '💡 Dica: Excelente caso caia uma pergunta que você realmente não sabe.'
        },
        {
          title: 'Escudo Paladino (Segunda Chance)',
          svg: window.GAME_ASSETS.puShield,
          desc: 'Cria uma proteção que perdoa o próximo erro cometido, mantendo sua sequência de combo.',
          tip: '💡 Dica: Essencial para garantir vitórias perfeitas com 3 estrelas na campanha.'
        },
        {
          title: 'Lâmpada do Conhecimento (Dica)',
          svg: window.GAME_ASSETS.puHint,
          desc: 'Abre uma janela com uma pista textual direta para te guiar até a resposta certa.',
          tip: '💡 Dica: Não gasta tempo do cronômetro enquanto o modal de dica estiver aberto.'
        }
      ];

      items.forEach(it => {
        const card = document.createElement('div');
        card.className = 'guide-item-card';
        card.innerHTML = `
          <div class="icon-badge-lg">${it.svg}</div>
          <div class="guide-item-info">
            <div class="guide-item-title">${it.title}</div>
            <div class="guide-item-desc">${it.desc}</div>
            <div class="guide-item-tip">${it.tip}</div>
          </div>
        `;
        content.appendChild(card);
      });

    } else if (tab === 'resources') {
      const items = [
        {
          title: 'Energia / Vidas (⚡)',
          svg: window.GAME_ASSETS.energy,
          desc: 'Cada partida iniciada consome 1 ponto de energia. O jogador tem capacidade máxima de 5 energias (5/5).',
          tip: '⚡ Recarga: Regenera 1 energia automaticamente a cada poucos minutos ou recarregue instantaneamente por 100 moedas.'
        },
        {
          title: 'Moedas de Ouro (🪙)',
          svg: window.GAME_ASSETS.coin,
          desc: 'Moeda principal ganha ao acertar perguntas, vencer partidas, abrir baús e cumprir missões diárias.',
          tip: '🪙 Uso: Compre power-ups, baús, pacotes de suprimentos e desbloqueie novos avatares na Loja.'
        },
        {
          title: 'Experiência (XP) & Níveis',
          svg: window.GAME_ASSETS.trophy,
          desc: 'Acumule XP para subir de nível e ganhar prestígio no ranking semanal.',
          tip: '⭐ Bônus: Cada subida de nível concede +200 Moedas de ouro grátis!'
        },
        {
          title: 'Multiplicadores de Combo 🔥',
          svg: window.GAME_ASSETS.puHourglass,
          desc: 'Acertos consecutivos rápidos ativam multiplicadores de Combo x2, x3 e x4.',
          tip: '🔥 Dica: Responda rápido para maximizar seus pontos e recompensas por partida.'
        }
      ];

      items.forEach(it => {
        const card = document.createElement('div');
        card.className = 'guide-item-card';
        card.innerHTML = `
          <div class="icon-badge-lg">${it.svg}</div>
          <div class="guide-item-info">
            <div class="guide-item-title">${it.title}</div>
            <div class="guide-item-desc">${it.desc}</div>
            <div class="guide-item-tip">${it.tip}</div>
          </div>
        `;
        content.appendChild(card);
      });

    } else if (tab === 'chests') {
      const items = [
        {
          title: 'Baú Comum de Madeira',
          svg: window.GAME_ASSETS.chestCommon,
          desc: 'Contém 60 a 110 Moedas de ouro, 30 XP e Power-ups comuns (+10s, 50/50).',
          tip: '🎁 Como obter: Vitórias em fases da campanha e missões diárias.'
        },
        {
          title: 'Baú Raro Prateado',
          svg: window.GAME_ASSETS.chestRare,
          desc: 'Contém 150 a 250 Moedas, 70 XP e Power-ups avançados (50/50, Congelar).',
          tip: '🎁 Como obter: Marcos de capítulos na campanha e pacotes da loja.'
        },
        {
          title: 'Baú Épico Imperial',
          svg: window.GAME_ASSETS.chestEpic,
          desc: 'Contém 350 a 550 Moedas, 150 XP, Trocas de Questão e 2ª Chance.',
          tip: '🎁 Como obter: Recompensas de ranking semanal e capítulos avançados.'
        },
        {
          title: 'Baú Lendário Cósmico',
          svg: window.GAME_ASSETS.chestLegendary,
          desc: 'O baú supremo com 800 a 1200 Moedas, 300 XP, múltiplos Escudos e Dicas.',
          tip: '👑 Como obter: Dia 7 do Bônus Diário e Cofres Especiais da Arena.'
        }
      ];

      items.forEach(it => {
        const card = document.createElement('div');
        card.className = 'guide-item-card';
        card.innerHTML = `
          <div class="icon-badge-lg">${it.svg}</div>
          <div class="guide-item-info">
            <div class="guide-item-title">${it.title}</div>
            <div class="guide-item-desc">${it.desc}</div>
            <div class="guide-item-tip">${it.tip}</div>
          </div>
        `;
        content.appendChild(card);
      });

    } else if (tab === 'modes') {
      const items = [
        {
          title: 'Campanha Principal (8 Capítulos)',
          svg: window.GAME_ASSETS.trophy,
          desc: 'Suba pela trilha de fases temáticas, conquistando até 3 estrelas por precisão e desbloqueando baús de marco.',
          tip: '🗺️ Meta: Complete todos os 8 capítulos com 3 estrelas para se consagrar Mestre do Saber!'
        },
        {
          title: 'Roleta da Sorte (Multiplicador 2x)',
          svg: window.GAME_ASSETS.puTarget,
          desc: 'Gire a roleta física para sortear a categoria da partida. Fatias especiais dobram suas moedas (2x Moedas)!',
          tip: '🎡 Dica: Use os giros grátis diários para acumular moedas mais rápido.'
        },
        {
          title: 'Missões Diárias & Bônus de 7 Dias',
          svg: window.GAME_ASSETS.coin,
          desc: 'Cumpra objetivos como combos, partidas jogadas e respostas corretas para coletar recompensas todo dia.',
          tip: '📅 Dica: Faça login 7 dias seguidos para resgatar o Baú Lendário no Dia 7!'
        }
      ];

      items.forEach(it => {
        const card = document.createElement('div');
        card.className = 'guide-item-card';
        card.innerHTML = `
          <div class="icon-badge-lg">${it.svg}</div>
          <div class="guide-item-info">
            <div class="guide-item-title">${it.title}</div>
            <div class="guide-item-desc">${it.desc}</div>
            <div class="guide-item-tip">${it.tip}</div>
          </div>
        `;
        content.appendChild(card);
      });
    }
  }
}

window.ui = new UIManager();
