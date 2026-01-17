document.addEventListener('DOMContentLoaded', function() {
    // Toggle password visibility
    const togglePassword = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('password');
    
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        const icon = this.querySelector('i');
        icon.className = type === 'password' ? 'fas fa-eye' : 'fas fa-eye-slash';
    });
    
    // Form validation
    const loginForm = document.getElementById('login-form');
    const emailInput = document.getElementById('email');
    const passwordInputField = document.getElementById('password');
    const emailError = document.getElementById('email-error');
    const passwordError = document.getElementById('password-error');
    
    // Real-time validation
    emailInput.addEventListener('input', validateEmail);
    passwordInputField.addEventListener('input', validatePassword);
    
    function validateEmail() {
        const email = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email) {
            showError(emailInput, emailError, 'Email is required');
            return false;
        } else if (!emailRegex.test(email)) {
            showError(emailInput, emailError, 'Please enter a valid email address');
            return false;
        } else {
            showSuccess(emailInput, emailError);
            return true;
        }
    }
    
    function validatePassword() {
        const password = passwordInputField.value;
        
        if (!password) {
            showError(passwordInputField, passwordError, 'Password is required');
            return false;
        } else if (password.length < 6) {
            showError(passwordInputField, passwordError, 'Password must be at least 6 characters');
            return false;
        } else {
            showSuccess(passwordInputField, passwordError);
            return true;
        }
    }
    
    function showError(input, errorElement, message) {
        input.classList.add('error');
        input.classList.remove('success');
        errorElement.textContent = message;
        errorElement.classList.add('error');
    }
    
    function showSuccess(input, errorElement) {
        input.classList.remove('error');
        input.classList.add('success');
        errorElement.textContent = '';
        errorElement.classList.remove('error');
    }
    
    // Form submission
    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();
        
        if (!isEmailValid || !isPasswordValid) {
            showAlert('Please fix the errors above', 'error');
            return;
        }
        
        // Get form data
        const email = emailInput.value.trim();
        const password = passwordInputField.value;
        const remember = document.getElementById('remember').checked;
        
        // Show loading state
        const loginBtn = document.getElementById('login-btn');
        const originalText = loginBtn.innerHTML;
        loginBtn.innerHTML = '<div class="loading-spinner"></div> Signing In...';
        loginBtn.disabled = true;
        
        try {
            // Simulate API call (replace with actual API call)
            await simulateLoginAPI(email, password, remember);
            
            // Show success
            showAlert('Login successful! Redirecting...', 'success');
            
            // Redirect based on user type
            setTimeout(() => {
                if (email === 'admin@demo.com') {
                    window.location.href = 'dashboard.html';
                } else {
                    window.location.href = 'index.html';
                }
            }, 1500);
            
        } catch (error) {
            // Show error
            showAlert(error.message, 'error');
            
            // Reset button
            loginBtn.innerHTML = originalText;
            loginBtn.disabled = false;
            
            // Show two-factor for specific users
            if (error.message.includes('Two-factor')) {
                showTwoFactorAuth();
            }
        }
    });
    
    // Simulate login API
    async function simulateLoginAPI(email, password, remember) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Demo credentials
                const demoCredentials = {
                    'user@demo.com': 'demo123',
                    'admin@demo.com': 'admin123',
                    'test@example.com': 'password123'
                };
                
                if (demoCredentials[email] && demoCredentials[email] === password) {
                    // Store login state (in real app, you'd store token)
                    if (remember) {
                        localStorage.setItem('rememberedEmail', email);
                    }
                    
                    // Simulate two-factor for admin
                    if (email === 'admin@demo.com') {
                        reject(new Error('Two-factor authentication required'));
                    } else {
                        resolve({ success: true, user: { email, role: email === 'admin@demo.com' ? 'admin' : 'user' } });
                    }
                } else {
                    reject(new Error('Invalid email or password'));
                }
            }, 1000);
        });
    }
    
    // Two-Factor Authentication
    const twoFactorAuth = document.getElementById('two-factor-auth');
    const otpInputs = document.querySelectorAll('.otp-input');
    const resendOtpBtn = document.getElementById('resend-otp');
    
    function showTwoFactorAuth() {
        twoFactorAuth.classList.add('active');
        otpInputs[0].focus();
        
        // Auto-focus next input
        otpInputs.forEach((input, index) => {
            input.addEventListener('input', (e) => {
                if (e.target.value.length === 1) {
                    if (index < otpInputs.length - 1) {
                        otpInputs[index + 1].focus();
                    }
                }
                input.classList.add('filled');
            });
            
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Backspace' && !e.target.value && index > 0) {
                    otpInputs[index - 1].focus();
                }
            });
        });
    }
    
    // Verify OTP
    otpInputs.forEach(input => {
        input.addEventListener('input', () => {
            const otp = Array.from(otpInputs).map(i => i.value).join('');
            if (otp.length === 6) {
                verifyOTP(otp);
            }
        });
    });
    
    async function verifyOTP(otp) {
        // Simulate OTP verification
        setTimeout(() => {
            if (otp === '123456') { // Demo OTP
                showAlert('Two-factor authentication successful!', 'success');
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
            } else {
                showAlert('Invalid verification code', 'error');
                otpInputs.forEach(input => {
                    input.value = '';
                    input.classList.remove('filled');
                });
                otpInputs[0].focus();
            }
        }, 1000);
    }
    
    // Resend OTP
    resendOtpBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showAlert('New verification code sent to your email', 'info');
        otpInputs.forEach(input => {
            input.value = '';
            input.classList.remove('filled');
        });
        otpInputs[0].focus();
    });
    
    // Quick login (demo users)
    document.querySelectorAll('.quick-user').forEach(button => {
        button.addEventListener('click', function() {
            const email = this.dataset.email;
            const password = this.dataset.password;
            
            emailInput.value = email;
            passwordInputField.value = password;
            
            // Trigger validation
            validateEmail();
            validatePassword();
            
            // Show info message
            showAlert(`Demo credentials loaded for ${email.split('@')[0]}`, 'info');
        });
    });
    
    // Social login
    document.getElementById('google-login').addEventListener('click', () => {
        showAlert('Google login would be implemented here', 'info');
    });
    
    document.getElementById('facebook-login').addEventListener('click', () => {
        showAlert('Facebook login would be implemented here', 'info');
    });
    
    // Forgot password modal
    const forgotPasswordBtn = document.getElementById('forgot-password-btn');
    const forgotPasswordModal = document.getElementById('forgot-password-modal');
    const modalClose = document.querySelector('.modal-close');
    const modalCancel = document.querySelector('.modal-cancel');
    const sendResetLink = document.getElementById('send-reset-link');
    
    forgotPasswordBtn.addEventListener('click', (e) => {
        e.preventDefault();
        forgotPasswordModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
    
    function closeModal() {
        forgotPasswordModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    modalClose.addEventListener('click', closeModal);
    modalCancel.addEventListener('click', closeModal);
    
    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (e.target === forgotPasswordModal) {
            closeModal();
        }
    });
    
    // Send reset link
    sendResetLink.addEventListener('click', () => {
        const resetEmail = document.getElementById('reset-email').value;
        
        if (!resetEmail || !resetEmail.includes('@')) {
            showAlert('Please enter a valid email address', 'error');
            return;
        }
        
        showAlert(`Reset link sent to ${resetEmail}`, 'success');
        closeModal();
    });
    
    // Check for remembered email
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
        emailInput.value = rememberedEmail;
        document.getElementById('remember').checked = true;
        validateEmail();
    }
    
    // Alert function
    function showAlert(message, type) {
        // Remove existing alerts
        const existingAlert = document.querySelector('.alert');
        if (existingAlert) existingAlert.remove();
        
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type}`;
        alertDiv.textContent = message;
        
        // Add styles
        alertDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 9999;
            animation: slideIn 0.3s ease;
        `;
        
        if (type === 'success') {
            alertDiv.style.background = '#10b981';
        } else if (type === 'error') {
            alertDiv.style.background = '#ef4444';
        } else if (type === 'info') {
            alertDiv.style.background = '#3b82f6';
        } else {
            alertDiv.style.background = '#f59e0b';
        }
        
        document.body.appendChild(alertDiv);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            alertDiv.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (alertDiv.parentNode) {
                    alertDiv.parentNode.removeChild(alertDiv);
                }
            }, 300);
        }, 3000);
    }
    
    // Add CSS for modal and alerts
    const style = document.createElement('style');
    style.textContent = `
        /* Modal Styles */
        .modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            z-index: 10000;
            animation: fadeIn 0.3s ease;
        }
        
        .modal-content {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 2rem;
            border-radius: 12px;
            width: 90%;
            max-width: 500px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
        }
        
        .modal-header h3 {
            font-size: 1.5rem;
            color: var(--dark-color);
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .modal-close {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: var(--gray-color);
            padding: 0.5rem;
            border-radius: 4px;
            transition: all 0.3s;
        }
        
        .modal-close:hover {
            background: #f3f4f6;
            color: var(--dark-color);
        }
        
        .modal-body {
            margin-bottom: 2rem;
        }
        
        .modal-body p {
            color: var(--gray-color);
            margin-bottom: 1.5rem;
        }
        
        .modal-footer {
            display: flex;
            justify-content: flex-end;
            gap: 1rem;
        }
        
        /* Alert Animations */
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        @keyframes fadeIn {
            from {
                opacity: 0;
            }
            to {
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
});