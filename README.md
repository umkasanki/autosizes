# Autosizes

A simple utility package for autosizing functionality.

## Installation

```bash
npm install autosizes
```

## Usage

### ES6 Modules (recommended)

```javascript
import { hello, getElementSize } from 'autosizes';

// Simple hello function
console.log(hello('World')); // Output: Hello, World!

// Get element dimensions
const element = document.getElementById('myElement');
const size = getElementSize(element);
console.log(size);
// Output: { width: 100, height: 50, scrollWidth: 100, scrollHeight: 50 }
```

### Import all

```javascript
import * as autosizes from 'autosizes';

console.log(autosizes.hello('World'));
const size = autosizes.getElementSize(element);
```

## API

### `hello(name)`

Returns a greeting message.

- **name** (string, optional): Name to greet. Default: 'World'
- **Returns**: (string) Greeting message

### `getElementSize(element)`

Get dimensions of a DOM element.

- **element** (HTMLElement): DOM element to measure
- **Returns**: (Object) Object with width, height, scrollWidth, scrollHeight properties

## License

MIT
