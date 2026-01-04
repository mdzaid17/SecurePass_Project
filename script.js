const passwordInput = document.getElementById('passwordInput');
const strengthBar = document.getElementById('strength-bar');
const message = document.getElementById('message');

// Event Listener: Runs every time you type
passwordInput.addEventListener('input', () => {
    const password = passwordInput.value;
    const strength = calculateStrength(password);
    updateUI(strength);
});

// Function to calculate strength score (0 to 4)
function calculateStrength(password) {
    let score = 0;

    if (password.length > 0) score++; // Has text
    if (password.length >= 8) score++; // Long enough
    if (/[0-9]/.test(password)) score++; // Has numbers
    if (/[^A-Za-z0-9]/.test(password)) score++; // Has symbols

    return score;
}

// Function to update the bar color and text
function updateUI(score) {
    if (score === 0) {
        strengthBar.style.width = '0%';
        strengthBar.style.backgroundColor = 'none';
        message.innerText = 'Password is empty';        
        message.style.color = '#b0b0c0';
    } else if (score < 3) {
        strengthBar.style.width = '30%';
        strengthBar.style.backgroundColor = '#ff4d4d'; // Red
        message.innerText = 'Weak';
        message.style.color = '#ff4d4d';
    } else if (score === 3) {
        strengthBar.style.width = '60%';
        strengthBar.style.backgroundColor = '#ffcc00'; // Yellow
        message.innerText = 'Medium';
        message.style.color = '#ffcc00';
    } else {
        strengthBar.style.width = '100%';
        strengthBar.style.backgroundColor = '#00ff55'; // Green
        message.innerText = 'Strong';
        message.style.color = '#00ff55';
    }
}

// Function to generate a random secure password
function generatePassword() {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
    let generatedPass = "";
    for (let i = 0; i < 12; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        generatedPass += chars[randomIndex];
    }
    passwordInput.value = generatedPass;
    // Manually trigger the input event to update the strength meter
    passwordInput.dispatchEvent(new Event('input'));
}

// Function to toggle password visibility
function togglePassword() {
    // If type is password, switch to text (and vice versa)
    // Note: In HTML I used type="text" for simplicity, but usually you toggle between "password" and "text"
    /* Since we want to see it for this demo, keeping it text is fine, 
       but here is how you would normally do it: */
    if(passwordInput.type === "password"){
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }
}