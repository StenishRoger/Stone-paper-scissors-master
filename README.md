# Frontend Mentor - Rock, Paper, Scissors solution

This is a solution to the [Rock, Paper, Scissors challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/rock-paper-scissors-game-pTgwgvgH). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the game depending on their device's screen size
- Play Rock, Paper, Scissors against the computer
- Maintain the state of the score after refreshing the browser
- **Bonus**: Play Rock, Paper, Scissors, Lizard, Spock against the computer

### Screenshot

![](./preview.jpg)

### Links

- Solution URL: [GitHub Repository](https://github.com/yourusername/rock-paper-scissors)
- Live Site URL: [Live Demo](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties (CSS Variables)
- Flexbox
- CSS Grid
- Mobile-first responsive workflow
- Vanilla JavaScript (ES6+)
- Class-based component architecture
- Event delegation pattern
- localStorage API for state persistence

### What I learned

This project was an excellent opportunity to practice object-oriented programming in JavaScript and implement a clean, maintainable architecture. Here are some key learnings:

#### 1. Class-Based Component Architecture

I structured the application using ES6 classes to separate concerns:

```js
// Game.js - Handles game logic
class Game {
  getResult(playerChoice, computerChoice) {
    // Win condition logic
  }
}

// UI.js - Manages DOM manipulation
class UI {
  updateScore(score) {
    // Update score display
  }
}

// App.js - Coordinates everything
class App {
  constructor() {
    this.game = new Game();
    this.ui = new UI();
  }
}
```

This separation made the code more maintainable and testable.

#### 2. Event Delegation Pattern

Instead of attaching listeners to individual buttons (which could cause duplicate listeners), I used event delegation:

```js
this.ui.elements.choiceSelection.addEventListener('click', (e) => {
  const wrapper = e.target.closest('.choice-btn-wrapper');
  if (wrapper) {
    const choice = wrapper.getAttribute('data-choice');
    if (this.isValidChoice(choice)) {
      this.playRound(choice);
    }
  }
});
```

This approach is more efficient and prevents memory leaks from duplicate event listeners.

#### 3. CSS Custom Properties for Theming

Using CSS variables made it easy to maintain consistent colors throughout the project:

```css
:root {
  --blue-500: hsl(230, 89%, 62%);
  --blue-700: hsl(229, 64%, 46%);
  --gold-500: hsl(39, 89%, 49%);
  /* ... */
}
```

#### 4. Responsive Design with CSS Grid and Flexbox

The battle result screen uses CSS Grid for layout, while the choice selection uses absolute positioning with Flexbox for centering:

```css
.battle-result {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 2rem;
}
```

#### 5. localStorage for State Persistence

Implemented score persistence using localStorage:

```js
saveScore() {
  localStorage.setItem('rps-score', this.score.toString());
}

loadScore() {
  const savedScore = localStorage.getItem('rps-score');
  if (savedScore !== null) {
    this.score = parseInt(savedScore, 10) || 0;
  }
}
```

### Continued development

Areas I'd like to continue working on:

1. **Animation Enhancements**: Add more sophisticated animations for choice reveals and result displays
2. **Accessibility**: Improve keyboard navigation and screen reader support
3. **Testing**: Add unit tests for game logic and integration tests for UI interactions
4. **Performance**: Optimize image loading and implement lazy loading if needed
5. **Game Statistics**: Add a statistics feature to track win/loss ratios and favorite choices
6. **Multiplayer Mode**: Implement online multiplayer functionality

### Useful resources

- [MDN Web Docs - Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes) - Comprehensive guide on ES6 classes
- [CSS-Tricks - Event Delegation](https://css-tricks.com/event-delegation-in-javascript/) - Great explanation of event delegation pattern
- [MDN Web Docs - localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) - localStorage API documentation
- [CSS-Tricks - CSS Custom Properties](https://css-tricks.com/a-complete-guide-to-custom-properties/) - Deep dive into CSS variables
- [Frontend Mentor](https://www.frontendmentor.io/) - Platform for practicing front-end development

## Author

- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)
- GitHub - [@yourusername](https://github.com/yourusername)

