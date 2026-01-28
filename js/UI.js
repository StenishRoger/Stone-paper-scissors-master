/**
 * UI Management Class
 * Handles all DOM manipulation and UI updates
 */
class UI {
  constructor() {
    this.elements = {
      // Score
      score: document.getElementById('score'),
      
      // Mode toggle
      originalModeBtn: document.getElementById('original-mode'),
      bonusModeBtn: document.getElementById('bonus-mode'),
      logoImg: document.getElementById('logo-img'),
      
      // Game areas
      choiceSelection: document.getElementById('choice-selection'),
      choiceSelectionBonus: document.getElementById('choice-selection-bonus'),
      battleResult: document.getElementById('battle-result'),
      
      // Player choice
      playerChoiceDisplay: document.getElementById('player-choice-display'),
      playerChoiceBtn: document.getElementById('player-choice-btn'),
      playerChoiceImg: document.getElementById('player-choice-img'),
      
      // House choice
      houseChoiceDisplay: document.getElementById('house-choice-display'),
      houseChoiceBtn: document.getElementById('house-choice-btn'),
      houseEmptyChoice: document.getElementById('house-empty-choice'),
      houseChoiceImg: document.getElementById('house-choice-img'),
      
      // Result
      resultMessage: document.getElementById('result-message'),
      resultText: document.getElementById('result-text'),
      playAgainBtn: document.getElementById('play-again-btn'),
      
      // Rules modal
      rulesBtn: document.getElementById('rules-btn'),
      modalOverlay: document.getElementById('modal-overlay'),
      modalClose: document.getElementById('modal-close'),
      rulesImg: document.getElementById('rules-img')
    };

    this.choiceImages = {
      rock: './images/icon-rock.svg',
      paper: './images/icon-paper.svg',
      scissors: './images/icon-scissors.svg',
      lizard: './images/icon-lizard.svg',
      spock: './images/icon-spock.svg'
    };
  }

  /**
   * Update score display
   * @param {number} score - Current score
   */
  updateScore(score) {
    this.elements.score.textContent = score;
  }

  /**
   * Switch between original and bonus mode
   * @param {boolean} isBonus - True for bonus mode
   */
  switchMode(isBonus) {
    if (isBonus) {
      this.elements.originalModeBtn.classList.remove('active');
      this.elements.bonusModeBtn.classList.add('active');
      this.elements.choiceSelection.style.display = 'none';
      this.elements.choiceSelectionBonus.style.display = 'flex';
      this.elements.logoImg.src = './images/logo-bonus.svg';
      this.elements.rulesImg.src = './images/image-rules-bonus.svg';
    } else {
      this.elements.bonusModeBtn.classList.remove('active');
      this.elements.originalModeBtn.classList.add('active');
      this.elements.choiceSelectionBonus.style.display = 'none';
      this.elements.choiceSelection.style.display = 'flex';
      this.elements.logoImg.src = './images/logo.svg';
      this.elements.rulesImg.src = './images/image-rules.svg';
    }
  }

  /**
   * Show choice selection screen
   */
  showChoiceSelection() {
    this.elements.battleResult.style.display = 'none';
    const currentMode = this.elements.choiceSelectionBonus.style.display === 'none' 
      ? this.elements.choiceSelection 
      : this.elements.choiceSelectionBonus;
    currentMode.style.display = 'flex';
  }

  /**
   * Show battle result screen
   */
  showBattleResult() {
    const currentMode = this.elements.choiceSelectionBonus.style.display === 'none' 
      ? this.elements.choiceSelection 
      : this.elements.choiceSelectionBonus;
    currentMode.style.display = 'none';
    this.elements.battleResult.style.display = 'grid';
  }

  /**
   * Display player's choice
   * @param {string} choice - Player's choice
   */
  displayPlayerChoice(choice) {
    this.elements.playerChoiceBtn.className = `choice-btn large ${choice}`;
    this.elements.playerChoiceImg.src = this.choiceImages[choice];
    this.elements.playerChoiceImg.alt = choice.charAt(0).toUpperCase() + choice.slice(1);
  }

  /**
   * Display house's choice with animation delay
   * @param {string} choice - House's choice
   * @param {Function} callback - Callback after animation
   */
  displayHouseChoice(choice, callback) {
    // Show empty choice first
    this.elements.houseEmptyChoice.style.display = 'block';
    this.elements.houseChoiceBtn.style.display = 'none';

    // After delay, show actual choice
    setTimeout(() => {
      this.elements.houseEmptyChoice.style.display = 'none';
      this.elements.houseChoiceBtn.style.display = 'flex';
      this.elements.houseChoiceBtn.className = `choice-btn large ${choice}`;
      this.elements.houseChoiceImg.src = this.choiceImages[choice];
      this.elements.houseChoiceImg.alt = choice.charAt(0).toUpperCase() + choice.slice(1);
      
      if (callback) callback();
    }, 1000);
  }

  /**
   * Display game result
   * @param {string} result - Game result ('win', 'lose', 'draw')
   */
  displayResult(result) {
    let resultMessage = '';
    if (result === 'win') {
      resultMessage = 'You Win';
    } else if (result === 'lose') {
      resultMessage = 'You Lose';
    } else {
      resultMessage = 'Draw';
    }

    this.elements.resultText.textContent = resultMessage;
  }

  /**
   * Show rules modal
   */
  showRulesModal() {
    this.elements.modalOverlay.style.display = 'flex';
  }

  /**
   * Hide rules modal
   */
  hideRulesModal() {
    this.elements.modalOverlay.style.display = 'none';
  }

  /**
   * Get all choice buttons for current mode
   * @returns {NodeList} Choice buttons
   */
  getChoiceButtons() {
    const currentMode = this.elements.choiceSelectionBonus.style.display === 'none' 
      ? this.elements.choiceSelection 
      : this.elements.choiceSelectionBonus;
    return currentMode.querySelectorAll('.choice-btn');
  }

  /**
   * Get choice buttons wrapper elements for current mode
   * @returns {NodeList} Choice button wrappers
   */
  getChoiceButtonWrappers() {
    const currentMode = this.elements.choiceSelectionBonus.style.display === 'none' 
      ? this.elements.choiceSelection 
      : this.elements.choiceSelectionBonus;
    return currentMode.querySelectorAll('.choice-btn-wrapper');
  }

  /**
   * Get all choice button wrappers (both modes)
   * @returns {NodeList} All choice button wrappers
   */
  getAllChoiceButtonWrappers() {
    const original = this.elements.choiceSelection.querySelectorAll('.choice-btn-wrapper');
    const bonus = this.elements.choiceSelectionBonus.querySelectorAll('.choice-btn-wrapper');
    return [...original, ...bonus];
  }
}

