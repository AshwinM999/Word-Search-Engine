# Word Match Engine

## Overview

Word Match Engine is an Angular application that compares every character typed by the user against a predefined set of words in real time.

The application updates the score instantly, highlights matched and unmatched characters, and displays the overall match percentage.

---

## Features

- Display predefined programming-related words
- Free text input
- Real-time character matching
- Case-insensitive comparison
- Live score counter
- Match percentage
- Character highlighting
- Progress bar
- Score animation
- Responsive UI
- Handles empty input
- Handles repeated characters
- Handles very long strings
- Handles special characters

---

## Matching Rules

- Character comparison is case-insensitive.
- Every typed character is checked independently.
- Repeated characters are counted.
- Spaces are ignored when calculating the percentage.
- Spaces are displayed as ␠ for visual feedback.
- Special characters are treated as unmatched characters.

---

## Technologies Used

- Angular 22
- TypeScript
- HTML5
- CSS3

---

## Project Structure

```
src
│
├── app
│   ├── app.ts
│   ├── app.html
│   └── app.css
│
├── main.ts
└── styles.css
```

---

## Installation

Clone the project

```bash
git clone <repository-url>
```

Move into the project

```bash
cd word-match-engine
```

Install dependencies

```bash
npm install
```

Run the project

```bash
ng serve
```

Open

```
http://localhost:4200
```

---

## Example

### Word Set

```
Angular
React
Java
Node
Express
MongoDB
JavaScript
TypeScript
```

### Input

```
Angular123
```

### Result

```
Matched Characters : 7

Percentage : 70%
```

---

## Edge Cases

✔ Empty input

✔ Only spaces

✔ Repeated characters

✔ Special characters

✔ Very long strings

---

## Author

Ashwin M