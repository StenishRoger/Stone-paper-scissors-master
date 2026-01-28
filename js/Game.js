/**
 * Game Logic Class
 * Handles game rules, win conditions, and computer choice generation
 */
class Game {
  constructor() {
    this.isBonusMode = false;
    this.choices = {
      original: ['rock', 'paper', 'scissors'],
      bonus: ['rock', 'paper', 'scissors', 'lizard', 'spock']
    };
    
    // Original game rules
    this.rulesOriginal = {
      rock: ['scissors'],
      paper: ['rock'],
      scissors: ['paper']
    };
    
    // Bonus game rules (Rock, Paper, Scissors, Lizard, Spock)
    this.rulesBonus = {
      rock: ['scissors', 'lizard'],
      paper: ['rock', 'spock'],
      scissors: ['paper', 'lizard'],
      lizard: ['spock', 'paper'],
      spock: ['scissors', 'rock']
    };
  }

  /**
   * Set game mode (original or bonus)
   * @param {boolean} isBonus - True for bonus mode, false for original
   */
  setMode(isBonus) {
    this.isBonusMode = isBonus;
  }

  /**
   * Get available choices for current mode
   * @returns {string[]} Array of available choices
   */
  getChoices() {
    return this.isBonusMode ? this.choices.bonus : this.choices.original;
  }

  /**
   * Generate computer's random choice
   * @returns {string} Computer's choice
   */
  getComputerChoice() {
    const availableChoices = this.getChoices();
    const randomIndex = Math.floor(Math.random() * availableChoices.length);
    return availableChoices[randomIndex];
  }

  /**
   * Determine game result
   * @param {string} playerChoice - Player's choice
   * @param {string} computerChoice - Computer's choice
   * @returns {string} 'win', 'lose', or 'draw'
   */
  getResult(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
      return 'draw';
    }

    const rules = this.isBonusMode ? this.rulesBonus : this.rulesOriginal;
    const beats = rules[playerChoice];

    if (beats && beats.includes(computerChoice)) {
      return 'win';
    }

    return 'lose';
  }

  /**
   * Calculate score change based on result
   * @param {string} result - Game result ('win', 'lose', 'draw')
   * @returns {number} Score change (-1, 0, or 1)
   */
  getScoreChange(result) {
    if (result === 'win') return 1;
    if (result === 'lose') return -1;
    return 0;
  }
}

