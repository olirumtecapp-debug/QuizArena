/**
 * Quiz Arena - Core Game Loop & Quiz Engine
 */

class QuizGame {
  constructor() {
    this.mode = 'quick'; // 'quick' | 'campaign'
    this.currentChapter = 1;
    this.currentLevel = 1;
    this.currentCategory = null;
    this.questions = [];
    this.currentQuestionIdx = 0;
    this.currentQuestion = null;

    this.score = 0;
    this.correctCount = 0;
    this.combo = 0;
    this.maxCombo = 0;

    // Timer
    this.timerMax = 15;
    this.timerCurrent = 15;
    this.timerInterval = null;
    this.isFrozen = false;
    this.freezeTimeout = null;

    // Active round modifiers
    this.secondChanceActive = false;
    this.isAnswerLocked = false;
    this.rewardMultiplier = 1; // From wheel lucky multiplier
  }

  startQuickMatch(category = null, multiplier = 1) {
    if (!window.gameStorage.consumeEnergy(1)) {
      window.ui.showToast('Sem energia! Aguarde recarregar ou compre mais.', '#EF4444');
      return false;
    }

    this.mode = 'quick';
    this.currentCategory = category;
    this.rewardMultiplier = multiplier;
    this.questions = getRandomQuestions(category, 5);
    this.initGameSession();
    return true;
  }

  startCampaignMatch(chapter, level) {
    if (!window.gameStorage.consumeEnergy(1)) {
      window.ui.showToast('Sem energia! Aguarde recarregar.', '#EF4444');
      return false;
    }

    this.mode = 'campaign';
    this.currentChapter = chapter;
    this.currentLevel = level;
    this.rewardMultiplier = 1;

    // Chapter themes
    const chapterCats = {
      1: null, // General
      2: 'geografia',
      3: 'ciencia',
      4: 'historia',
      5: 'esportes',
      6: 'cultura',
      7: 'misterio',
      8: null  // Master
    };

    const cat = chapterCats[chapter] || null;
    this.currentCategory = cat;
    this.questions = getRandomQuestions(cat, 5);
    this.initGameSession();
    return true;
  }

  initGameSession() {
    this.currentQuestionIdx = 0;
    this.score = 0;
    this.correctCount = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.secondChanceActive = false;

    window.ui.switchScreen('game');
    this.loadQuestion();
  }

  loadQuestion() {
    if (this.currentQuestionIdx >= this.questions.length) {
      this.endGame();
      return;
    }

    this.isAnswerLocked = false;
    this.isFrozen = false;
    this.timerCurrent = this.timerMax;
    this.currentQuestion = this.questions[this.currentQuestionIdx];

    window.ui.renderQuestion(this.currentQuestion, this.currentQuestionIdx, this.questions.length, this.combo);
    this.startTimer();
  }

  startTimer() {
    this.clearTimer();
    this.updateTimerDisplay();

    this.timerInterval = setInterval(() => {
      if (this.isFrozen || this.isAnswerLocked) return;

      this.timerCurrent -= 0.1;
      this.updateTimerDisplay();

      // Urgent ticking sound when under 4 seconds
      if (this.timerCurrent <= 4 && Math.floor(this.timerCurrent * 10) % 10 === 0) {
        window.soundEngine.playTimerTick(true);
      }

      if (this.timerCurrent <= 0) {
        this.timerCurrent = 0;
        this.updateTimerDisplay();
        this.handleTimeOut();
      }
    }, 100);
  }

  clearTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
    if (this.freezeTimeout) {
      clearTimeout(this.freezeTimeout);
      this.freezeTimeout = null;
    }
  }

  updateTimerDisplay() {
    const fillPercent = Math.max(0, this.timerCurrent / this.timerMax);
    const circle = document.getElementById('timer-bar-circle');
    const label = document.getElementById('timer-num');
    const container = document.getElementById('timer-wrap');

    if (label) {
      label.innerText = Math.ceil(this.timerCurrent);
    }

    if (circle) {
      const maxOffset = 220; // stroke-dasharray
      circle.style.strokeDashoffset = (1 - fillPercent) * maxOffset;

      if (this.isFrozen) {
        circle.style.stroke = '#38BDF8';
        if (container) container.classList.add('timer-frozen');
      } else {
        if (container) container.classList.remove('timer-frozen');
        if (fillPercent > 0.5) {
          circle.style.stroke = '#10B981'; // Green
        } else if (fillPercent > 0.25) {
          circle.style.stroke = '#F59E0B'; // Yellow
        } else {
          circle.style.stroke = '#EF4444'; // Red
        }
      }
    }

    if (container) {
      if (this.timerCurrent <= 4 && this.timerCurrent > 0) {
        container.classList.add('timer-urgent');
      } else {
        container.classList.remove('timer-urgent');
      }
    }
  }

  handleAnswer(selectedIndex) {
    if (this.isAnswerLocked) return;
    this.isAnswerLocked = true;
    this.clearTimer();

    const isCorrect = (selectedIndex === this.currentQuestion.correct);
    const optionsCards = document.querySelectorAll('.answer-card');

    if (isCorrect) {
      // Correct!
      window.soundEngine.playCorrect();
      this.correctCount++;
      this.combo++;
      if (this.combo > this.maxCombo) this.maxCombo = this.combo;

      // Score formula
      const timeBonus = Math.round(this.timerCurrent * 10);
      const comboMult = Math.min(4, 1 + (this.combo - 1) * 0.5);
      const points = Math.round((100 + timeBonus) * comboMult);
      this.score += points;

      if (optionsCards[selectedIndex]) {
        optionsCards[selectedIndex].classList.add('correct');
      }

      // Combo particles & sound
      if (this.combo >= 2) {
        window.soundEngine.playCombo(this.combo);
        const rect = optionsCards[selectedIndex].getBoundingClientRect();
        window.particleEngine.createComboSparks(rect.left + rect.width / 2, rect.top + rect.height / 2, this.combo);
        window.particleEngine.showFloatingText(`COMBO x${this.combo}!`, rect.left + rect.width / 2, rect.top - 20, '#F59E0B', '24px');
      }

      // Update mission stats
      window.gameStorage.updateMissionProgress('m1', 1);
      if (this.combo >= 3) {
        window.gameStorage.updateMissionProgress('m4', 1);
      }

      setTimeout(() => {
        this.currentQuestionIdx++;
        this.loadQuestion();
      }, 1100);

    } else {
      // Wrong!
      if (this.secondChanceActive) {
        // Shield saves the player!
        this.secondChanceActive = false;
        window.soundEngine.playPowerup();
        window.ui.showToast('🛡️ Segunda Chance Usada! Tente outra resposta.', '#3B82F6');
        if (optionsCards[selectedIndex]) {
          optionsCards[selectedIndex].classList.add('eliminated');
        }
        this.isAnswerLocked = false;
        this.startTimer();
        return;
      }

      window.soundEngine.playWrong();
      this.combo = 0; // Reset combo

      if (optionsCards[selectedIndex]) {
        optionsCards[selectedIndex].classList.add('wrong');
      }
      // Reveal correct option
      if (optionsCards[this.currentQuestion.correct]) {
        optionsCards[this.currentQuestion.correct].classList.add('correct');
      }

      setTimeout(() => {
        this.currentQuestionIdx++;
        this.loadQuestion();
      }, 1400);
    }
  }

  handleTimeOut() {
    this.isAnswerLocked = true;
    window.soundEngine.playWrong();
    this.combo = 0;

    const optionsCards = document.querySelectorAll('.answer-card');
    if (optionsCards[this.currentQuestion.correct]) {
      optionsCards[this.currentQuestion.correct].classList.add('correct');
    }

    window.ui.showToast('⏰ Tempo Esgotado!', '#EF4444');

    setTimeout(() => {
      this.currentQuestionIdx++;
      this.loadQuestion();
    }, 1400);
  }

  // --- POWER-UP ACTIONS ---

  useTimePlus() {
    if (this.isAnswerLocked) return;
    if (window.gameStorage.usePowerup('timePlus')) {
      window.soundEngine.playPowerup();
      this.timerCurrent = Math.min(this.timerMax, this.timerCurrent + 10);
      this.updateTimerDisplay();
      window.ui.updatePowerupDockCounts();
      window.ui.showToast('⏳ +10 Segundos Adicionados!', '#10B981');
    } else {
      window.ui.showBuyPrompt('timePlus');
    }
  }

  useFiftyFifty() {
    if (this.isAnswerLocked) return;
    if (window.gameStorage.usePowerup('fiftyFifty')) {
      window.soundEngine.playPowerup();
      window.ui.updatePowerupDockCounts();

      const correct = this.currentQuestion.correct;
      const wrongIndices = [0, 1, 2, 3].filter(i => i !== correct);
      const shuffledWrong = wrongIndices.sort(() => 0.5 - Math.random());
      const toEliminate = shuffledWrong.slice(0, 2);

      const cards = document.querySelectorAll('.answer-card');
      toEliminate.forEach(idx => {
        if (cards[idx]) cards[idx].classList.add('eliminated');
      });

      window.ui.showToast('🎯 50/50: 2 Alternativas Removidas!', '#8B5CF6');
    } else {
      window.ui.showBuyPrompt('fiftyFifty');
    }
  }

  useFreeze() {
    if (this.isAnswerLocked || this.isFrozen) return;
    if (window.gameStorage.usePowerup('freeze')) {
      window.soundEngine.playPowerup();
      this.isFrozen = true;
      this.updateTimerDisplay();
      window.ui.updatePowerupDockCounts();
      window.ui.showToast('❄️ Tempo Congelado por 6s!', '#06B6D4');

      this.freezeTimeout = setTimeout(() => {
        this.isFrozen = false;
        this.updateTimerDisplay();
      }, 6000);
    } else {
      window.ui.showBuyPrompt('freeze');
    }
  }

  useSwap() {
    if (this.isAnswerLocked) return;
    if (window.gameStorage.usePowerup('swap')) {
      window.soundEngine.playPowerup();
      window.ui.updatePowerupDockCounts();
      window.ui.showToast('🔄 Pergunta Trocada!', '#F59E0B');

      // Pull new single question from pool
      const newPool = getRandomQuestions(this.currentCategory, 1);
      if (newPool.length > 0) {
        this.questions[this.currentQuestionIdx] = newPool[0];
      }
      this.loadQuestion();
    } else {
      window.ui.showBuyPrompt('swap');
    }
  }

  useSecondChance() {
    if (this.isAnswerLocked || this.secondChanceActive) return;
    if (window.gameStorage.usePowerup('secondChance')) {
      window.soundEngine.playPowerup();
      this.secondChanceActive = true;
      window.ui.updatePowerupDockCounts();
      window.ui.showToast('🛡️ Segunda Chance Ativada!', '#3B82F6');
    } else {
      window.ui.showBuyPrompt('secondChance');
    }
  }

  useHint() {
    if (this.isAnswerLocked) return;
    if (window.gameStorage.usePowerup('hint')) {
      window.soundEngine.playPowerup();
      window.ui.updatePowerupDockCounts();
      const hintText = this.currentQuestion.hint || 'Pense com atenção nas opções disponíveis!';
      window.ui.showHintModal(hintText);
    } else {
      window.ui.showBuyPrompt('hint');
    }
  }

  endGame() {
    this.clearTimer();
    const total = this.questions.length;
    const accuracy = Math.round((this.correctCount / total) * 100);

    // Reward calculations
    const baseCoins = this.correctCount * 25;
    const comboBonusCoins = this.maxCombo * 10;
    const earnedCoins = Math.round((baseCoins + comboBonusCoins) * this.rewardMultiplier);

    const earnedXp = Math.round((this.correctCount * 20 + this.score * 0.1));

    // Calculate stars
    let stars = 0;
    if (this.correctCount > 0) stars = 1;
    if (accuracy >= 60) stars = 2;
    if (accuracy >= 80) stars = 3;

    // Apply to storage
    window.gameStorage.addCoins(earnedCoins);
    const leveledUp = window.gameStorage.addXP(earnedXp);
    window.gameStorage.addWeeklyScore(this.score);

    // Update global game stats
    const stats = window.gameStorage.data.stats;
    stats.gamesPlayed++;
    if (accuracy >= 60) stats.gamesWon++;
    stats.questionsAnswered += total;
    stats.questionsCorrect += this.correctCount;
    if (this.maxCombo > stats.maxCombo) stats.maxCombo = this.maxCombo;
    window.gameStorage.save();

    // Mission update: 2 matches played
    window.gameStorage.updateMissionProgress('m3', 1);

    // Save Campaign progress if in campaign mode
    if (this.mode === 'campaign') {
      window.gameStorage.saveCampaignLevel(this.currentChapter, this.currentLevel, stars, this.score);
    }

    // Audio & Visual celebratory feedback
    setTimeout(() => {
      window.soundEngine.playFanfare();
      window.particleEngine.createConfetti(window.innerWidth / 2, window.innerHeight / 3, 80);
    }, 200);

    window.ui.renderResults({
      mode: this.mode,
      currentChapter: this.currentChapter,
      currentLevel: this.currentLevel,
      score: this.score,
      correctCount: this.correctCount,
      totalQuestions: total,
      accuracy: accuracy,
      earnedCoins: earnedCoins,
      earnedXp: earnedXp,
      stars: stars,
      leveledUp: leveledUp
    });
  }

  nextCampaignLevel() {
    let nextChap = this.currentChapter;
    let nextLvl = this.currentLevel + 1;

    if (nextLvl > 5) {
      nextChap++;
      nextLvl = 1;
    }

    if (nextChap > 8) {
      window.ui.showToast('🏆 Parabéns! Você concluiu todos os 8 Capítulos da Campanha!', '#F59E0B');
      window.ui.switchScreen('campaign');
      return;
    }

    this.startCampaignMatch(nextChap, nextLvl);
  }

  retryMatch() {
    if (this.mode === 'campaign') {
      this.startCampaignMatch(this.currentChapter, this.currentLevel);
    } else {
      this.startQuickMatch(this.currentCategory, this.rewardMultiplier);
    }
  }

  playAgain() {
    this.retryMatch();
  }
}

window.quizGame = new QuizGame();
