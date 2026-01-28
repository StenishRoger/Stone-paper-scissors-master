/**
 * Main Application Class
 * Coordinates game logic and UI interactions
 */
class App {
  constructor() {
    this.game = new Game();
    this.ui = new UI();
    this.score = 0;
    this.isBonusMode = false;

    this.init();
  }

  /**
   * Initialize the application
   */
  init() {
    this.loadScore();
    this.setupEventListeners();
    this.updateMode(this.isBonusMode);
  }

  /**
   * Set up all event listeners
   */
  setupEventListeners() {
    // Mode toggle buttons
    this.ui.elements.originalModeBtn.addEventListener('click', () => {
      this.updateMode(false);
    });

    this.ui.elements.bonusModeBtn.addEventListener('click', () => {
      this.updateMode(true);
    });

    // Choice buttons - use event delegation to avoid duplicate listeners
    this.ui.elements.choiceSelection.addEventListener('click', (e) => {
      const wrapper = e.target.closest('.choice-btn-wrapper');
      if (wrapper) {
        const choice = wrapper.getAttribute('data-choice');
        if (this.isValidChoice(choice)) {
          this.playRound(choice);
        }
      }
    });

    this.ui.elements.choiceSelectionBonus.addEventListener('click', (e) => {
      const wrapper = e.target.closest('.choice-btn-wrapper');
      if (wrapper) {
        const choice = wrapper.getAttribute('data-choice');
        if (this.isValidChoice(choice)) {
          this.playRound(choice);
        }
      }
    });

    // Play again button
    this.ui.elements.playAgainBtn.addEventListener('click', () => {
      this.resetGame();
    });

    // Rules modal
    this.ui.elements.rulesBtn.addEventListener('click', () => {
      this.ui.showRulesModal();
    });

    this.ui.elements.modalClose.addEventListener('click', () => {
      this.ui.hideRulesModal();
    });

    this.ui.elements.modalOverlay.addEventListener('click', (e) => {
      if (e.target === this.ui.elements.modalOverlay) {
        this.ui.hideRulesModal();
      }
    });

    // Keyboard support for modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && 
          this.ui.elements.modalOverlay.style.display === 'flex') {
        this.ui.hideRulesModal();
      }
    });
  }

  /**
   * Check if choice is valid for current mode
   * @param {string} choice - Choice to validate
   * @returns {boolean} True if valid
   */
  isValidChoice(choice) {
    const availableChoices = this.game.getChoices();
    return availableChoices.includes(choice);
  }

  /**
   * Update game mode
   * @param {boolean} isBonus - True for bonus mode
   */
  updateMode(isBonus) {
    this.isBonusMode = isBonus;
    this.game.setMode(isBonus);
    this.ui.switchMode(isBonus);
    this.resetGame();
  }

  /**
   * Play a round of the game
   * @param {string} playerChoice - Player's choice
   */
  playRound(playerChoice) {
    // Show battle result screen
    this.ui.showBattleResult();

    // Display player's choice immediately
    this.ui.displayPlayerChoice(playerChoice);

    // Get computer's choice
    const computerChoice = this.game.getComputerChoice();

    // Display computer's choice with delay
    this.ui.displayHouseChoice(computerChoice, () => {
      // Calculate result
      const result = this.game.getResult(playerChoice, computerChoice);
      
      // Display result
      this.ui.displayResult(result);

      // Update score
      const scoreChange = this.game.getScoreChange(result);
      this.updateScore(this.score + scoreChange);
    });
  }

  /**
   * Update score and save to localStorage
   * @param {number} newScore - New score value
   */
  updateScore(newScore) {
    this.score = newScore;
    this.ui.updateScore(this.score);
    this.saveScore();
  }

  /**
   * Reset game to initial state
   */
  resetGame() {
    this.ui.showChoiceSelection();
  }

  /**
   * Load score from localStorage
   */
  loadScore() {
    const savedScore = localStorage.getItem('rps-score');
    if (savedScore !== null) {
      this.score = parseInt(savedScore, 10) || 0;
      this.ui.updateScore(this.score);
    }
  }

  /**
   * Save score to localStorage
   */
  saveScore() {
    localStorage.setItem('rps-score', this.score.toString());
  }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new App();
});

