/**
 * Study Buddy Custom Cursor System
 * Handles cursor rendering, animations, and interactions
 */

class StudyBuddyCursor {
  constructor(options = {}) {
    this.options = {
      type: 'base', // 'base', 'animated', 'playful', 'gamification'
      enableTrail: true,
      enableSparkles: true,
      enablePoints: true,
      enableHover: true,
      enableClick: true,
      trailLength: 8,
      animationSpeed: 1,
      ...options
    };
    
    this.cursor = null;
    this.trail = [];
    this.isHovering = false;
    this.isClicking = false;
    this.mousePos = { x: 0, y: 0 };
    
    this.init();
  }
  
  init() {
    this.createCursor();
    this.bindEvents();
    this.startAnimation();
  }
  
  createCursor() {
    // Create cursor container
    const container = document.createElement('div');
    container.className = 'cursor-container';
    container.id = 'cursor-container';
    
    // Create cursor element
    this.cursor = document.createElement('div');
    this.cursor.className = `cursor cursor-${this.options.type}`;
    this.cursor.id = 'custom-cursor';
    
    // Load SVG content based on type
    this.loadCursorSVG();
    
    container.appendChild(this.cursor);
    document.body.appendChild(container);
  }
  
  async loadCursorSVG() {
    try {
      const response = await fetch(`cursors/${this.options.type}-cursor.svg`);
      const svgText = await response.text();
      
      // Create a wrapper for the SVG
      const svgWrapper = document.createElement('div');
      svgWrapper.innerHTML = svgText;
      svgWrapper.style.width = '100%';
      svgWrapper.style.height = '100%';
      
      this.cursor.appendChild(svgWrapper);
      
      // Set initial cursor position
      this.updateCursorPosition(this.mousePos.x, this.mousePos.y);
      
    } catch (error) {
      console.warn(`Failed to load cursor SVG: ${error.message}`);
      this.createFallbackCursor();
    }
  }
  
  createFallbackCursor() {
    // Create a simple fallback cursor
    this.cursor.innerHTML = `
      <div style="
        width: 24px;
        height: 24px;
        border: 2px solid #6366f1;
        border-radius: 50%;
        background: rgba(99, 102, 241, 0.2);
        position: relative;
      ">
        <div style="
          width: 8px;
          height: 8px;
          background: #6366f1;
          border-radius: 50%;
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        "></div>
      </div>
    `;
  }
  
  bindEvents() {
    // Mouse move
    document.addEventListener('mousemove', (e) => {
      this.mousePos = { x: e.clientX, y: e.clientY };
      this.updateCursorPosition(e.clientX, e.clientY);
      
      if (this.options.enableTrail && this.options.type === 'animated') {
        this.addTrailPoint(e.clientX, e.clientY);
      }
    });
    
    // Mouse enter/leave
    document.addEventListener('mouseenter', () => {
      this.showCursor();
    });
    
    document.addEventListener('mouseleave', () => {
      this.hideCursor();
    });
    
    // Click events
    if (this.options.enableClick) {
      document.addEventListener('mousedown', (e) => {
        this.handleClick(e);
      });
      
      document.addEventListener('mouseup', (e) => {
        this.handleRelease(e);
      });
    }
    
    // Hover events
    if (this.options.enableHover) {
      this.bindHoverEvents();
    }
    
    // Window resize
    window.addEventListener('resize', () => {
      this.updateCursorPosition(this.mousePos.x, this.mousePos.y);
    });
  }
  
  bindHoverEvents() {
    const hoverableElements = document.querySelectorAll('button, a, .card, .hoverable, [data-cursor-hover]');
    
    hoverableElements.forEach(element => {
      element.addEventListener('mouseenter', () => {
        this.handleHover(element);
      });
      
      element.addEventListener('mouseleave', () => {
        this.handleUnhover(element);
      });
    });
    
    // Observe DOM changes to bind new elements
    const observer = new MutationObserver(() => {
      const newHoverableElements = document.querySelectorAll('button, a, .card, .hoverable, [data-cursor-hover]:not([data-cursor-bound])');
      newHoverableElements.forEach(element => {
        element.setAttribute('data-cursor-bound', 'true');
        element.addEventListener('mouseenter', () => this.handleHover(element));
        element.addEventListener('mouseleave', () => this.handleUnhover(element));
      });
    });
    
    observer.observe(document.body, { childList: true, subtree: true });
  }
  
  handleHover(element) {
    this.isHovering = true;
    this.cursor.classList.add('hovering');
    
    // Add specific hover class based on element type
    if (element.tagName === 'BUTTON' || element.classList.contains('btn')) {
      this.cursor.classList.add('hovering-button');
    } else if (element.tagName === 'A' || element.classList.contains('link')) {
      this.cursor.classList.add('hovering-link');
    } else if (element.classList.contains('card')) {
      this.cursor.classList.add('hovering-card');
    }
    
    // Scale cursor
    this.cursor.style.transform = 'translate(-50%, -50%) scale(1.2)';
    
    // Add sparkle effect for playful cursor
    if (this.options.type === 'playful' && this.options.enableSparkles) {
      this.createSparkleEffect(element);
    }
  }
  
  handleUnhover(element) {
    this.isHovering = false;
    this.cursor.classList.remove('hovering', 'hovering-button', 'hovering-link', 'hovering-card');
    this.cursor.style.transform = 'translate(-50%, -50%) scale(1)';
  }
  
  handleClick(e) {
    this.isClicking = true;
    this.cursor.classList.add('clicking');
    this.cursor.style.transform = 'translate(-50%, -50%) scale(0.9)';
    
    // Add click ripple effect
    this.createClickRipple(e.clientX, e.clientY);
    
    // Add points effect for gamification cursor
    if (this.options.type === 'gamification' && this.options.enablePoints) {
      this.createPointsEffect(e.clientX, e.clientY);
    }
  }
  
  handleRelease(e) {
    this.isClicking = false;
    this.cursor.classList.remove('clicking');
    
    const scale = this.isHovering ? 1.2 : 1;
    this.cursor.style.transform = `translate(-50%, -50%) scale(${scale})`;
  }
  
  createSparkleEffect(element) {
    const rect = element.getBoundingClientRect();
    const sparkleCount = 3;
    
    for (let i = 0; i < sparkleCount; i++) {
      setTimeout(() => {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle-effect';
        sparkle.style.cssText = `
          position: fixed;
          width: 4px;
          height: 4px;
          background: #fbbf24;
          border-radius: 50%;
          pointer-events: none;
          z-index: 10001;
          left: ${rect.left + Math.random() * rect.width}px;
          top: ${rect.top + Math.random() * rect.height}px;
          animation: sparkleFloat 1s ease-out forwards;
        `;
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
          sparkle.remove();
        }, 1000);
      }, i * 100);
    }
  }
  
  createClickRipple(x, y) {
    const ripple = document.createElement('div');
    ripple.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      width: 20px;
      height: 20px;
      border: 2px solid #6366f1;
      border-radius: 50%;
      pointer-events: none;
      z-index: 10001;
      transform: translate(-50%, -50%) scale(0);
      animation: rippleEffect 0.6s ease-out forwards;
    `;
    
    document.body.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
  }
  
  createPointsEffect(x, y) {
    const points = [10, 15, 25]; // Different point values
    
    points.forEach((point, index) => {
      setTimeout(() => {
        const pointElement = document.createElement('div');
        pointElement.style.cssText = `
          position: fixed;
          left: ${x}px;
          top: ${y}px;
          color: #10b981;
          font-size: 14px;
          font-weight: bold;
          pointer-events: none;
          z-index: 10001;
          transform: translate(-50%, -50%);
          animation: pointsFloat 1.5s ease-out forwards;
        `;
        pointElement.textContent = `+${point}`;
        
        document.body.appendChild(pointElement);
        
        setTimeout(() => {
          pointElement.remove();
        }, 1500);
      }, index * 100);
    });
  }
  
  addTrailPoint(x, y) {
    const trailPoint = {
      x: x,
      y: y,
      timestamp: Date.now(),
      opacity: 1
    };
    
    this.trail.push(trailPoint);
    
    // Limit trail length
    if (this.trail.length > this.options.trailLength) {
      this.trail.shift();
    }
    
    // Create visual trail element
    const trailElement = document.createElement('div');
    trailElement.className = 'trail-point';
    trailElement.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      width: 4px;
      height: 4px;
      background: #8b5cf6;
      border-radius: 50%;
      pointer-events: none;
      z-index: 9998;
      transform: translate(-50%, -50%);
      animation: trailFade 0.8s ease-out forwards;
    `;
    
    document.body.appendChild(trailElement);
    
    setTimeout(() => {
      trailElement.remove();
    }, 800);
  }
  
  updateCursorPosition(x, y) {
    if (this.cursor) {
      this.cursor.style.left = x + 'px';
      this.cursor.style.top = y + 'px';
    }
  }
  
  showCursor() {
    if (this.cursor) {
      this.cursor.style.opacity = '1';
      this.cursor.style.visibility = 'visible';
    }
  }
  
  hideCursor() {
    if (this.cursor) {
      this.cursor.style.opacity = '0';
      this.cursor.style.visibility = 'hidden';
    }
  }
  
  startAnimation() {
    // Add CSS animations if not already present
    if (!document.getElementById('cursor-animations')) {
      const style = document.createElement('style');
      style.id = 'cursor-animations';
      style.textContent = `
        @keyframes sparkleFloat {
          0% { transform: translate(-50%, -50%) scale(0) rotate(0deg); opacity: 1; }
          50% { transform: translate(-50%, -50%) scale(1) rotate(180deg); opacity: 0.8; }
          100% { transform: translate(-50%, -50%) scale(0) rotate(360deg); opacity: 0; }
        }
        
        @keyframes rippleEffect {
          0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
          100% { transform: translate(-50%, -50%) scale(3); opacity: 0; }
        }
        
        @keyframes pointsFloat {
          0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
          100% { transform: translate(-50%, -50%) translateY(-30px) scale(1.2); opacity: 0; }
        }
        
        @keyframes trailFade {
          0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
          100% { transform: translate(-50%, -50%) scale(0.3); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }
  }
  
  // Public methods for changing cursor type
  setType(type) {
    if (['base', 'animated', 'playful', 'gamification'].includes(type)) {
      this.options.type = type;
      this.cursor.className = `cursor cursor-${type}`;
      this.loadCursorSVG();
    }
  }
  
  destroy() {
    if (this.cursor) {
      this.cursor.remove();
    }
    const container = document.getElementById('cursor-container');
    if (container) {
      container.remove();
    }
  }
}

// Auto-initialize cursor when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Check for cursor preference in localStorage
  const cursorType = localStorage.getItem('studyBuddyCursorType') || 'base';
  
  // Initialize cursor
  window.studyBuddyCursor = new StudyBuddyCursor({
    type: cursorType,
    enableTrail: true,
    enableSparkles: true,
    enablePoints: true,
    enableHover: true,
    enableClick: true
  });
  
  // Add cursor selector functionality
  createCursorSelector();
});

function createCursorSelector() {
  const selector = document.createElement('div');
  selector.id = 'cursor-selector';
  selector.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(10px);
    border-radius: 12px;
    padding: 12px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    z-index: 10000;
    display: flex;
    gap: 8px;
  `;
  
  const cursorTypes = [
    { type: 'base', label: 'Base', icon: '⚪' },
    { type: 'animated', label: 'Animated', icon: '✨' },
    { type: 'playful', label: 'Playful', icon: '✏️' },
    { type: 'gamification', label: 'Gamified', icon: '🏆' }
  ];
  
  cursorTypes.forEach(({ type, label, icon }) => {
    const button = document.createElement('button');
    button.innerHTML = `${icon}<br><small>${label}</small>`;
    button.style.cssText = `
      background: none;
      border: 2px solid transparent;
      border-radius: 8px;
      padding: 8px;
      cursor: pointer;
      font-size: 12px;
      text-align: center;
      transition: all 0.2s ease;
    `;
    
    button.addEventListener('click', () => {
      window.studyBuddyCursor.setType(type);
      localStorage.setItem('studyBuddyCursorType', type);
      
      // Update button states
      selector.querySelectorAll('button').forEach(btn => {
        btn.style.borderColor = 'transparent';
        btn.style.background = 'transparent';
      });
      button.style.borderColor = '#6366f1';
      button.style.background = 'rgba(99, 102, 241, 0.1)';
    });
    
    selector.appendChild(button);
  });
  
  document.body.appendChild(selector);
  
  // Highlight current cursor type
  const currentType = localStorage.getItem('studyBuddyCursorType') || 'base';
  const currentButton = selector.querySelector(`button:nth-child(${cursorTypes.findIndex(ct => ct.type === currentType) + 1})`);
  if (currentButton) {
    currentButton.style.borderColor = '#6366f1';
    currentButton.style.background = 'rgba(99, 102, 241, 0.1)';
  }
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = StudyBuddyCursor;
}



