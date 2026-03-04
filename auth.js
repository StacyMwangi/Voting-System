const API_URL = 'http://localhost/PigaKura/php';

class Auth {
  constructor() {
    this.currentUser = JSON.parse(localStorage.getItem('pigaKuraCurrentUser')) || null;
  }

  async register(name, idNumber, email, password) {
    try {
      console.log('Registering:', { name, idNumber, email, password });
      const response = await fetch(`${API_URL}/register.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, idNumber, email, password })
      });
      
      console.log('Response status:', response.status);
      const result = await response.json();
      console.log('Response data:', result);
      
      if (result.success) {
        await this.sendOTP(email);
        return { success: true, requiresOTP: true };
      }
      return result;
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, message: 'Registration failed: ' + error.message };
    }
  }

  async login(email, password) {
    try {
      const response = await fetch(`${API_URL}/login.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const result = await response.json();
      
      if (result.success) {
        localStorage.setItem('pigaKuraPendingUser', JSON.stringify(result.user));
        await this.sendOTP(result.user.email);
        return { success: true, requiresOTP: true };
      }
      return result;
    } catch (error) {
      return { success: false, message: 'Login failed' };
    }
  }

  async sendOTP(email) {
    try {
      const response = await fetch(`${API_URL}/send_otp.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      
      const result = await response.json();
      if (result.success) {
        alert(`OTP sent to ${email}. For demo: ${result.otp}`);
      }
      return result;
    } catch (error) {
      return { success: false, message: 'Failed to send OTP' };
    }
  }

  async verifyOTP(otp) {
    try {
      const response = await fetch(`${API_URL}/verify_otp.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ otp })
      });
      
      const result = await response.json();
      
      if (result.success) {
        const pendingUser = JSON.parse(localStorage.getItem('pigaKuraPendingUser'));
        this.currentUser = pendingUser;
        localStorage.setItem('pigaKuraCurrentUser', JSON.stringify(pendingUser));
        localStorage.removeItem('pigaKuraPendingUser');
      }
      return result;
    } catch (error) {
      return { success: false, message: 'Verification failed' };
    }
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('pigaKuraCurrentUser');
  }

  isLoggedIn() {
    return this.currentUser !== null;
  }
}

const auth = new Auth();

// Page protection
function requireAuth() {
  if (!auth.isLoggedIn()) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

// Login form handler
if (document.getElementById('loginForm')) {
  document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    const password = this.querySelector('input[type="password"]').value;
    
    const result = await auth.login(email, password);
    if (result.success && result.requiresOTP) {
      window.location.href = 'otp.html';
    } else if (result.success) {
      window.location.href = 'index.html';
    } else {
      alert(result.message);
    }
  });
}

// Register form handler
if (document.getElementById('registerForm')) {
  document.getElementById('registerForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const inputs = this.querySelectorAll('input');
    const name = inputs[0].value;
    const idNumber = inputs[1].value;
    const email = inputs[2].value;
    const password = inputs[3].value;
    const confirmPassword = inputs[4].value;
    
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    
    const result = await auth.register(name, idNumber, email, password);
    if (result.success && result.requiresOTP) {
      window.location.href = 'otp.html';
    } else if (result.success) {
      alert('Account created successfully! Please login.');
      window.location.href = 'login.html';
    } else {
      alert(result.message);
    }
  });
}

// OTP form handler
if (document.getElementById('otpForm')) {
  const otpInputs = document.querySelectorAll('.otp-input');
  
  otpInputs.forEach((input, index) => {
    input.addEventListener('input', function() {
      if (this.value && index < otpInputs.length - 1) {
        otpInputs[index + 1].focus();
      }
    });
    
    input.addEventListener('keydown', function(e) {
      if (e.key === 'Backspace' && !this.value && index > 0) {
        otpInputs[index - 1].focus();
      }
    });
  });
  
  document.getElementById('otpForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const otp = Array.from(otpInputs).map(input => input.value).join('');
    
    if (otp.length !== 6) {
      alert('Please enter all 6 digits');
      return;
    }
    
    const result = await auth.verifyOTP(otp);
    if (result.success) {
      window.location.href = 'index.html';
    } else {
      alert(result.message);
    }
  });
}

// Resend OTP function
function resendOTP() {
  const pendingUser = JSON.parse(localStorage.getItem('pigaKuraPendingUser'));
  if (pendingUser && pendingUser.email) {
    auth.sendOTP(pendingUser.email);
  } else {
    alert('No pending registration found');
  }
}
