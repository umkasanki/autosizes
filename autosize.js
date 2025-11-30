/**
 * Autosizes - A simple utility package
 */

/**
 * Simple hello function
 * @param {string} name - Name to greet
 * @returns {string} Greeting message
 */
export function hello(name = 'World') {
  return `Hello, ${name}!`;
}

/**
 * Get element dimensions
 * @param {HTMLElement} element - DOM element
 * @returns {Object} Element dimensions
 */
export function getElementSize(element) {
  if (!element || !(element instanceof HTMLElement)) {
    throw new Error('Invalid element provided');
  }

  return {
    width: element.offsetWidth,
    height: element.offsetHeight,
    scrollWidth: element.scrollWidth,
    scrollHeight: element.scrollHeight,
  };
}
