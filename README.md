# 🔐 Password Strength Checker

A simple, interactive tool that helps users create stronger passwords by providing real-time feedback on password security.

![Password Checker Demo](https://via.placeholder.com/800x400?text=Password+Strength+Checker)

## 📋 Table of Contents
- [Features](#features)
- [How It Works](#how-it-works)
- [Installation](#installation)
- [Usage](#usage)
- [Password Criteria](#password-criteria)
- [Technologies Used](#technologies-used)
- [File Structure](#file-structure)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- **Real-time Password Strength Analysis** - Check password strength as you type
- **Visual Strength Meter** - Color-coded progress bar showing password strength
- **Detailed Criteria Checklist** - See exactly what your password is missing
- **Password Visibility Toggle** - Show/hide password with a click
- **Responsive Design** - Works on desktop and mobile devices
- **No External Dependencies** - Pure vanilla JavaScript

## 🎯 How It Works

The tool evaluates passwords based on 5 key security criteria:

1. **Length** - Minimum 8 characters
2. **Uppercase Letters** - At least one capital letter (A-Z)
3. **Lowercase Letters** - At least one small letter (a-z)
4. **Numbers** - At least one digit (0-9)
5. **Special Characters** - At least one symbol (!@#$%^&*(),.?":{}|<>)

Each criterion adds 1 point to the overall score, resulting in 5 possible strength levels:

| Score | Strength | Color |
|-------|----------|-------|
| 0-2 | Weak | Red |
| 3 | Fair | Yellow |
| 4 | Good | Blue |
| 5 | Strong | Green |

## 💻 Installation

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- VS Code (recommended) or any text editor
- Live Server extension for VS Code (optional but recommended)

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/password-checker.git
   cd password-checker