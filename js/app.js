/**
 * Quiz Arena - Main App Initialization & Event Listeners
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Sound and Particle engines
  window.soundEngine.init();
  window.particleEngine.init();

  // Initialize UI & State
  window.ui.init();

  // Setup Energy Auto-Recharge Interval (Every 10 seconds check)
  setInterval(() => {
    window.gameStorage.checkEnergyRecharge();
    window.ui.updateHUD();
  }, 10000);

  // --- GLOBAL BUTTON EVENT LISTENERS ---

  // Topbar Profile click
  const profilePill = document.querySelector('.profile-pill');
  if (profilePill) {
    profilePill.addEventListener('click', () => {
      window.ui.switchScreen('profile');
    });
  }

  // Topbar Coins click -> Open Shop
  const btnCoins = document.getElementById('hud-coins-badge');
  if (btnCoins) {
    btnCoins.addEventListener('click', () => {
      window.ui.switchScreen('shop');
    });
  }

  // Topbar Energy click -> Buy energy prompt
  const btnEnergy = document.getElementById('hud-energy-badge');
  if (btnEnergy) {
    btnEnergy.addEventListener('click', () => {
      window.soundEngine.playClick();
      if (window.gameStorage.data.energy < window.gameStorage.data.maxEnergy) {
        if (window.gameStorage.spendCoins(100)) {
          window.soundEngine.playCoin();
          window.gameStorage.data.energy = window.gameStorage.data.maxEnergy;
          window.gameStorage.save();
          window.ui.updateHUD();
          window.ui.showToast('⚡ Energia Recarregada ao Máximo!', '#10B981');
        } else {
          window.ui.showToast('Moedas insuficientes (100 moedas para recarregar)!', '#EF4444');
        }
      } else {
        window.ui.showToast('Sua energia já está cheia!', '#3B82F6');
      }
    });
  }

  // Main Menu Big Play Button -> Open Wheel or Game Picker
  const btnPlayHero = document.getElementById('btn-play-hero');
  if (btnPlayHero) {
    btnPlayHero.addEventListener('click', () => {
      window.soundEngine.playPop();
      window.ui.switchScreen('wheel');
    });
  }

  // Main Menu Cards
  const menuButtons = [
    { id: 'menu-btn-campaign', screen: 'campaign' },
    { id: 'menu-btn-wheel', screen: 'wheel' },
    { id: 'menu-btn-shop', screen: 'shop' },
    { id: 'menu-btn-missions', screen: 'missions' },
    { id: 'menu-btn-calendar', screen: 'calendar' },
    { id: 'menu-btn-chests', screen: 'chests' },
    { id: 'menu-btn-ranking', screen: 'ranking' },
    { id: 'menu-btn-guide', screen: 'guide' },
    { id: 'menu-btn-settings', screen: 'settings' }
  ];

  menuButtons.forEach(btn => {
    const el = document.getElementById(btn.id);
    if (el) {
      el.addEventListener('click', () => {
        window.ui.switchScreen(btn.screen);
      });
    }
  });

  // Bottom Navigation Bar Items
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const screen = item.dataset.screen;
      if (screen) {
        window.ui.switchScreen(screen);
      }
    });
  });

  // Lucky Wheel Spin Button
  const btnSpin = document.getElementById('btn-spin-wheel');
  if (btnSpin) {
    btnSpin.addEventListener('click', () => {
      window.ui.spinWheel();
    });
  }

  // Wheel Center Hub Click
  const wheelHub = document.getElementById('wheel-center-hub');
  if (wheelHub) {
    wheelHub.addEventListener('click', () => {
      window.ui.spinWheel();
    });
  }

  // Campaign Navigation Buttons
  const btnPrevChapter = document.getElementById('btn-prev-chapter');
  const btnNextChapter = document.getElementById('btn-next-chapter');
  if (btnPrevChapter) btnPrevChapter.addEventListener('click', () => window.ui.prevChapter());
  if (btnNextChapter) btnNextChapter.addEventListener('click', () => window.ui.nextChapter());

  // Shop Tabs
  const shopTabs = document.querySelectorAll('.shop-tab-btn');
  shopTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      window.soundEngine.playClick();
      shopTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      window.ui.renderShop(tab.dataset.tab);
    });
  });

  // Power-up Bar in Gameplay
  const bindPowerup = (btnId, fn) => {
    const el = document.getElementById(btnId);
    if (el) el.addEventListener('click', fn);
  };

  bindPowerup('btn-pu-time', () => window.quizGame.useTimePlus());
  bindPowerup('btn-pu-fifty', () => window.quizGame.useFiftyFifty());
  bindPowerup('btn-pu-freeze', () => window.quizGame.useFreeze());
  bindPowerup('btn-pu-swap', () => window.quizGame.useSwap());
  bindPowerup('btn-pu-shield', () => window.quizGame.useSecondChance());
  bindPowerup('btn-pu-hint', () => window.quizGame.useHint());

  // Results Actions
  const btnPlayAgain = document.getElementById('btn-play-again');
  const btnResultsMenu = document.getElementById('btn-results-menu');
  if (btnPlayAgain) {
    btnPlayAgain.addEventListener('click', () => {
      window.soundEngine.playPop();
      window.ui.switchScreen('wheel');
    });
  }
  if (btnResultsMenu) {
    btnResultsMenu.addEventListener('click', () => {
      window.soundEngine.playClick();
      window.ui.switchScreen('menu');
    });
  }

  // Modals close buttons
  const bindCloseModal = (btnId, modalId) => {
    const el = document.getElementById(btnId);
    if (el) {
      el.addEventListener('click', () => {
        window.soundEngine.playClick();
        const m = document.getElementById(modalId);
        if (m) m.classList.remove('active');
      });
    }
  };

  bindCloseModal('btn-close-hint', 'hint-modal');
  bindCloseModal('btn-close-levelup', 'level-up-modal');
  bindCloseModal('btn-close-tutorial', 'tutorial-modal');

  // Settings Toggles
  const toggleSfx = document.getElementById('toggle-sfx');
  const toggleMusic = document.getElementById('toggle-music');
  const toggleHaptics = document.getElementById('toggle-haptics');
  const btnResetData = document.getElementById('btn-reset-data');

  if (toggleSfx) {
    toggleSfx.addEventListener('click', () => {
      const isCurrentlyOn = toggleSfx.classList.contains('on');
      toggleSfx.classList.toggle('on', !isCurrentlyOn);
      window.soundEngine.setSfx(!isCurrentlyOn);
      window.gameStorage.data.settings.sfx = !isCurrentlyOn;
      window.gameStorage.save();
    });
  }

  if (toggleMusic) {
    toggleMusic.addEventListener('click', () => {
      const isCurrentlyOn = toggleMusic.classList.contains('on');
      toggleMusic.classList.toggle('on', !isCurrentlyOn);
      window.soundEngine.setMusic(!isCurrentlyOn);
      window.gameStorage.data.settings.music = !isCurrentlyOn;
      window.gameStorage.save();
    });
  }

  if (toggleHaptics) {
    toggleHaptics.addEventListener('click', () => {
      const isCurrentlyOn = toggleHaptics.classList.contains('on');
      toggleHaptics.classList.toggle('on', !isCurrentlyOn);
      window.gameStorage.data.settings.haptics = !isCurrentlyOn;
      window.gameStorage.save();
    });
  }

  if (btnResetData) {
    btnResetData.addEventListener('click', () => {
      if (confirm('Tem certeza que deseja redefinir todo o progresso do jogo?')) {
        window.gameStorage.reset();
        window.ui.updateHUD();
        window.ui.switchScreen('menu');
        window.ui.showToast('Progresso reiniciado com sucesso!', '#F59E0B');
      }
    });
  }

  // Support Modal Listeners
  const btnHudSupport = document.getElementById('btn-hud-support');
  if (btnHudSupport) {
    btnHudSupport.addEventListener('click', () => {
      window.ui.showSupportModal();
    });
  }

  const btnSettingsSupport = document.getElementById('btn-settings-support');
  if (btnSettingsSupport) {
    btnSettingsSupport.addEventListener('click', () => {
      window.ui.showSupportModal();
    });
  }

  const btnCloseSupport = document.getElementById('btn-close-support');
  if (btnCloseSupport) {
    btnCloseSupport.addEventListener('click', () => {
      window.ui.closeSupportModal();
    });
  }

  const btnCopyPixCode = document.getElementById('btn-copy-pix-code');
  if (btnCopyPixCode) {
    btnCopyPixCode.addEventListener('click', () => {
      window.ui.copyPixCode();
    });
  }

  const btnSettingsGuide = document.getElementById('btn-settings-guide');
  if (btnSettingsGuide) {
    btnSettingsGuide.addEventListener('click', () => {
      window.ui.switchScreen('guide');
    });
  }

  // Guide tabs delegation
  const guideTabBtns = document.querySelectorAll('.guide-tab-btn');
  guideTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.guidetab;
      if (tab) {
        window.soundEngine.playClick();
        window.ui.renderGuide(tab);
      }
    });
  });

  // Audio start trigger on first user gesture
  document.body.addEventListener('click', () => {
    window.soundEngine.init();
  }, { once: true });
});
