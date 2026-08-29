// Get all the elements we need
const passwordInput = document.getElementById('passwordInput');
const toggleBtn = document.getElementById('toggleBtn');
const strengthBar = document.getElementById('strengthBar');
const strengthText = document.getElementById('strengthText');

// Get all criterion elements
const lengthCriterion = document.getElementById('length');
const uppercaseCriterion = document.getElementById('uppercase');
const lowercaseCriterion = document.getElementById('lowercase');
const numberCriterion = document.getElementById('number');
const specialCriterion = document.getElementById('special');

// Toggle password visibility
let isPasswordVisible = false;

toggleBtn.addEventListener('click', function() {
    isPasswordVisible = !isPasswordVisible;
    passwordInput.type = isPasswordVisible ? 'text' : 'password';
    toggleBtn.textContent = isPasswordVisible ? '🙈' : '👁️';
});

// Check password strength on every keystroke
passwordInput.addEventListener('input', function() {
    const password = this.value;
    checkPasswordStrength(password);
});

function checkPasswordStrength(password) {
    // Check each criterion
    const hasLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    // Update UI for each criterion
    updateCriterion(lengthCriterion, hasLength);
    updateCriterion(uppercaseCriterion, hasUppercase);
    updateCriterion(lowercaseCriterion, hasLowercase);
    updateCriterion(numberCriterion, hasNumber);
    updateCriterion(specialCriterion, hasSpecial);

    // Count how many criteria are met
    let score = 0;
    if (hasLength) score++;
    if (hasUppercase) score++;
    if (hasLowercase) score++;
    if (hasNumber) score++;
    if (hasSpecial) score++;

    // Update the strength meter and text
    updateStrengthMeter(score, password);
}

function updateCriterion(element, isValid) {
    const icon = element.querySelector('.icon');
    if (isValid) {
        element.className = 'criterion valid';
        icon.textContent = '✅';
    } else {
        element.className = 'criterion invalid';
        icon.textContent = '❌';
    }
}

function updateStrengthMeter(score, password) {
    // If password is empty, reset everything
    if (password.length === 0) {
        strengthBar.style.width = '0%';
        strengthBar.className = 'strength-bar';
        strengthText.textContent = 'Enter a password to check';
        strengthText.style.color = '#333';
        return;
    }

    let strengthLevel, color, message;

    // Determine strength based on score
    if (score <= 2) {
        strengthLevel = 'weak';
        color = '#dc3545';
        message = 'Weak Password - Try adding more variety';
    } else if (score === 3) {
        strengthLevel = 'fair';
        color = '#ffc107';
        message = 'Fair Password - Could be stronger';
    } else if (score === 4) {
        strengthLevel = 'good';
        color = '#17a2b8';
        message = 'Good Password - Almost there!';
    } else if (score === 5) {
        strengthLevel = 'strong';
        color = '#28a745';
        message = 'Strong Password - Great job! 🎉';
    }

    // Calculate width based on score
    const width = (score / 5) * 100;
    
    // Update the bar
    strengthBar.style.width = width + '%';
    strengthBar.className = 'strength-bar ' + strengthLevel;
    strengthBar.style.background = color;

    // Update the text
    strengthText.textContent = message;
    strengthText.style.color = color;
}

// Check initial state (empty password)
checkPasswordStrength('');