document.addEventListener('DOMContentLoaded', function() {
    let currentStep = 1;
    const totalSteps = 4;
    
    // Initialize steps
    function updateSteps() {
        // Update progress steps
        document.querySelectorAll('.progress-step').forEach((step, index) => {
            const stepNumber = index + 1;
            step.classList.remove('active', 'completed');
            
            if (stepNumber < currentStep) {
                step.classList.add('completed');
            } else if (stepNumber === currentStep) {
                step.classList.add('active');
            }
        });
        
        // Show/hide form steps
        document.querySelectorAll('.registration-step').forEach((step, index) => {
            if (index + 1 === currentStep) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });
        
        // Update buttons
        updateButtons();
    }
    
    // Update button visibility
    function updateButtons() {
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const submitBtn = document.getElementById('submit-btn');
        
        if (currentStep === 1) {
            prevBtn.style.visibility = 'hidden';
        } else {
            prevBtn.style.visibility = 'visible';
        }
        
        if (currentStep === totalSteps) {
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'flex';
        } else {
            nextBtn.style.display = 'flex';
            submitBtn.style.display = 'none';
        }
    }
    
    // Next button click
    document.getElementById('next-btn').addEventListener('click', function() {
        if (validateCurrentStep()) {
            if (currentStep < totalSteps) {
                currentStep++;
                updateSteps();
                
                // Update confirmation summary on step 4
                if (currentStep === 4) {
                    updateConfirmationSummary();
                }
            }
        }
    });
    
    // Previous button click
    document.getElementById('prev-btn').addEventListener('click', function() {
        if (currentStep > 1) {
            currentStep--;
            updateSteps();
        }
    });
    
    // Validate current step
    function validateCurrentStep() {
        let isValid = true;
        
        switch(currentStep) {
            case 1:
                isValid = validatePersonalInfo();
                break;
            case 2:
                isValid = validateAccountInfo();
                break;
            case 3:
                isValid = validateLicenseInfo();
                break;
        }
        
        return isValid;
    }
    
    // Validate personal information
    function validatePersonalInfo() {
        const firstName = document.getElementById('first-name');
        const lastName = document.getElementById('last-name');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');
        const dob = document.getElementById('dob');
        
        let isValid = true;
        
        // Clear previous validation messages
        clearValidationMessages();
        
        // Validate first name
        if (!firstName.value.trim()) {
            showValidationError(firstName, 'First name is required');
            isValid = false;
        } else if (firstName.value.trim().length < 2) {
            showValidationError(firstName, 'First name must be at least 2 characters');
            isValid = false;
        }
        
        // Validate last name
        if (!lastName.value.trim()) {
            showValidationError(lastName, 'Last name is required');
            isValid = false;
        }
        
        // Validate email
        if (!email.value.trim()) {
            showValidationError(email, 'Email is required');
            isValid = false;
        } else if (!isValidEmail(email.value)) {
            showValidationError(email, 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate phone
        if (!phone.value.trim()) {
            showValidationError(phone, 'Phone number is required');
            isValid = false;
        } else if (!isValidPhone(phone.value)) {
            showValidationError(phone, 'Please enter a valid phone number');
            isValid = false;
        }
        
        // Validate date of birth
        if (dob.value) {
            const birthDate = new Date(dob.value);
            const today = new Date();
            const age = today.getFullYear() - birthDate.getFullYear();
            
            if (age < 18) {
                showValidationError(dob, 'You must be at least 18 years old');
                isValid = false;
            }
        }
        
        return isValid;
    }
    
    // Validate account information
    function validateAccountInfo() {
        const password = document.getElementById('password');
        const confirmPassword = document.getElementById('confirm-password');
        
        let isValid = true;
        
        clearValidationMessages();
        
        // Validate password
        if (!password.value) {
            showValidationError(password, 'Password is required');
            isValid = false;
        } else if (password.value.length < 8) {
            showValidationError(password, 'Password must be at least 8 characters');
            isValid = false;
        } else if (!hasStrongPassword(password.value)) {
            showValidationError(password, 'Password must include uppercase, lowercase, number and special character');
            isValid = false;
        }
        
        // Validate confirm password
        if (!confirmPassword.value) {
            showValidationError(confirmPassword, 'Please confirm your password');
            isValid = false;
        } else if (password.value !== confirmPassword.value) {
            showValidationError(confirmPassword, 'Passwords do not match');
            isValid = false;
        }
        
        return isValid;
    }
    
    // Validate license information
    function validateLicenseInfo() {
        const licenseNumber = document.getElementById('license-number');
        
        let isValid = true;
        
        clearValidationMessages();
        
        // Validate license number
        if (!licenseNumber.value.trim()) {
            showValidationError(licenseNumber, 'License number is required');
            isValid = false;
        } else if (licenseNumber.value.trim().length < 5) {
            showValidationError(licenseNumber, 'Please enter a valid license number');
            isValid = false;
        }
        
        return isValid;
    }
    
    // Email validation
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Phone validation
    function isValidPhone(phone) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
    }
    
    // Strong password validation
    function hasStrongPassword(password) {
        const hasUpperCase = /[A-Z]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasNumbers = /\d/.test(password);
        const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
        
        return hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar;
    }
    
    // Show validation error
    function showValidationError(input, message) {
        input.classList.add('error');
        const validationMessage = input.nextElementSibling;
        if (validationMessage && validationMessage.classList.contains('validation-message')) {
            validationMessage.textContent = message;
            validationMessage.classList.add('error');
        }
    }
    
    // Clear validation messages
    function clearValidationMessages() {
        document.querySelectorAll('.validation-message').forEach(msg => {
            msg.textContent = '';
            msg.classList.remove('error', 'success');
        });
        
        document.querySelectorAll('input, select').forEach(input => {
            input.classList.remove('error', 'success');
        });
    }
    
    // Show success validation
    function showValidationSuccess(input) {
        input.classList.remove('error');
        input.classList.add('success');
    }
    
    // Update confirmation summary
    function updateConfirmationSummary() {
        document.getElementById('summary-name').textContent = 
            `${document.getElementById('first-name').value} ${document.getElementById('last-name').value}`;
        
        document.getElementById('summary-email').textContent = 
            document.getElementById('email').value;
        
        document.getElementById('summary-phone').textContent = 
            document.getElementById('phone').value;
    }
    
    // Password strength meter
    const passwordInput = document.getElementById('password');
    const strengthMeter = document.querySelector('.strength-meter');
    const strengthText = document.querySelector('.password-strength-text');
    
    if (passwordInput && strengthMeter) {
        passwordInput.addEventListener('input', function() {
            const password = this.value;
            let strength = 0;
            let text = '';
            
            // Check password strength
            if (password.length >= 8) strength++;
            if (/[A-Z]/.test(password)) strength++;
            if (/[a-z]/.test(password)) strength++;
            if (/\d/.test(password)) strength++;
            if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength++;
            
            // Update meter
            strengthMeter.className = 'strength-meter';
            if (password.length === 0) {
                strengthMeter.style.width = '0';
                text = '';
            } else if (strength <= 2) {
                strengthMeter.classList.add('weak');
                text = 'Weak';
            } else if (strength <= 4) {
                strengthMeter.classList.add('medium');
                text = 'Medium';
            } else {
                strengthMeter.classList.add('strong');
                text = 'Strong';
            }
            
            strengthText.textContent = text;
        });
    }
    
    // Toggle password visibility
    document.querySelectorAll('.toggle-password').forEach(button => {
        button.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);
            
            const icon = this.querySelector('i');
            icon.className = type === 'password' ? 'fas fa-eye' : 'fas fa-eye-slash';
        });
    });
    
    // License file upload
    const licenseUploadArea = document.getElementById('license-upload-area');
    const licenseFileInput = document.getElementById('license-file');
    const licensePreview = document.getElementById('license-preview');
    const licensePreviewImg = document.getElementById('license-preview-img');
    
    if (licenseUploadArea) {
        licenseUploadArea.addEventListener('click', () => licenseFileInput.click());
        
        licenseUploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            licenseUploadArea.style.borderColor = 'var(--primary-color)';
            licenseUploadArea.style.background = 'rgba(37, 99, 235, 0.1)';
        });
        
        licenseUploadArea.addEventListener('dragleave', () => {
            licenseUploadArea.style.borderColor = '';
            licenseUploadArea.style.background = '';
        });
        
        licenseUploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            licenseUploadArea.style.borderColor = '';
            licenseUploadArea.style.background = '';
            
            if (e.dataTransfer.files.length) {
                handleLicenseFile(e.dataTransfer.files[0]);
            }
        });
        
        licenseFileInput.addEventListener('change', (e) => {
            if (e.target.files.length) {
                handleLicenseFile(e.target.files[0]);
            }
        });
    }
    
    function handleLicenseFile(file) {
        // Validate file
        const validTypes = ['image/jpeg', 'image/png', 'application/pdf'];
        const maxSize = 5 * 1024 * 1024; // 5MB
        
        if (!validTypes.includes(file.type)) {
            showAlert('Please upload JPG, PNG or PDF files only', 'error');
            return;
        }
        
        if (file.size > maxSize) {
            showAlert('File size must be less than 5MB', 'error');
            return;
        }
        
        // Show preview for images
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                licensePreviewImg.src = e.target.result;
                licensePreview.style.display = 'block';
            };
            reader.readAsDataURL(file);
        } else {
            licensePreview.style.display = 'block';
            licensePreviewImg.src = '';
            licensePreview.innerHTML = '<p>PDF Document Uploaded: ' + file.name + '</p>';
        }
        
        showAlert('License file uploaded successfully', 'success');
    }
    
    // Form submission
    document.getElementById('registration-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateCurrentStep()) {
            const terms = document.getElementById('terms');
            if (!terms.checked) {
                showAlert('You must agree to the Terms & Conditions', 'error');
                return;
            }
            
            // Show loading
            const submitBtn = document.getElementById('submit-btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                showAlert('Account created successfully!', 'success');
                
                // Reset form
                this.reset();
                currentStep = 1;
                updateSteps();
                
                // Show success message
                document.querySelector('.registration-form-container').innerHTML = `
                    <div class="success-message" style="text-align: center; padding: 3rem 2rem;">
                        <div style="width: 80px; height: 80px; background: #10b981; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2.5rem; margin: 0 auto 1.5rem;">
                            <i class="fas fa-check"></i>
                        </div>
                        <h2 style="font-size: 1.75rem; margin-bottom: 1rem; color: var(--dark-color);">Registration Successful!</h2>
                        <p style="color: var(--gray-color); margin-bottom: 2rem; font-size: 1.1rem;">
                            Welcome to Rent-A-Ride! Your account has been created successfully.
                        </p>
                        <div style="background: #f9fafb; padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
                            <p><strong>Next Steps:</strong></p>
                            <ul style="text-align: left; margin-top: 1rem;">
                                <li>Check your email for verification</li>
                                <li>Complete your profile setup</li>
                                <li>Book your first car and enjoy 10% discount</li>
                            </ul>
                        </div>
                        <div style="display: flex; gap: 1rem; justify-content: center;">
                            <a href="login.html" class="btn" style="padding: 0.75rem 1.5rem; background: var(--primary-color); color: white; text-decoration: none; border-radius: 8px;">Login Now</a>
                            <a href="index.html" class="btn" style="padding: 0.75rem 1.5rem; border: 2px solid var(--primary-color); color: var(--primary-color); text-decoration: none; border-radius: 8px;">Go to Home</a>
                        </div>
                    </div>
                `;
            }, 2000);
        }
    });
    
    // Real-time validation
    document.querySelectorAll('input[required]').forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim()) {
                showValidationSuccess(this);
            }
        });
    });
    
    // Alert function
    function showAlert(message, type) {
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type}`;
        alertDiv.textContent = message;
        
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
        } else {
            alertDiv.style.background = '#3b82f6';
        }
        
        document.body.appendChild(alertDiv);
        
        setTimeout(() => {
            alertDiv.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => alertDiv.remove(), 300);
        }, 3000);
    }
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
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
        
        .confirmation-summary {
            background: #f9fafb;
            padding: 1.5rem;
            border-radius: 12px;
            margin-bottom: 2rem;
        }
        
        .summary-item {
            display: flex;
            margin-bottom: 1rem;
            padding-bottom: 1rem;
            border-bottom: 1px solid #e5e7eb;
        }
        
        .summary-item:last-child {
            border-bottom: none;
            flex-direction: column;
        }
        
        .summary-item span:first-child {
            font-weight: 600;
            color: var(--dark-color);
            min-width: 150px;
        }
        
        .summary-item ul {
            list-style: none;
            margin-top: 0.5rem;
        }
        
        .summary-item li {
            padding: 0.25rem 0;
            color: var(--gray-color);
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .summary-item li:before {
            content: '✓';
            color: #10b981;
            font-weight: bold;
        }
    `;
    document.head.appendChild(style);
    
    // Initialize
    updateSteps();
    
    // Set minimum date for date of birth (18 years ago)
    const dobInput = document.getElementById('dob');
    if (dobInput) {
        const today = new Date();
        const minDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
        dobInput.max = minDate.toISOString().split('T')[0];
    }
    
    // Set date limits for license dates
    const licenseIssue = document.getElementById('license-issue');
    const licenseExpiry = document.getElementById('license-expiry');
    
    if (licenseIssue && licenseExpiry) {
        const today = new Date().toISOString().split('T')[0];
        licenseIssue.max = today;
        licenseExpiry.min = today;
        
        licenseIssue.addEventListener('change', function() {
            licenseExpiry.min = this.value;
        });
    }
});