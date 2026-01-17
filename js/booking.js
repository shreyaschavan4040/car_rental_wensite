document.addEventListener('DOMContentLoaded', function() {
    // Initialize booking steps
    let currentStep = 1;
    const totalSteps = 4;
    
    // Update step display
    function updateSteps() {
        // Update step indicators
        document.querySelectorAll('.step').forEach((step, index) => {
            const stepNumber = index + 1;
            if (stepNumber < currentStep) {
                step.classList.remove('active');
                step.classList.add('completed');
            } else if (stepNumber === currentStep) {
                step.classList.add('active');
                step.classList.remove('completed');
            } else {
                step.classList.remove('active', 'completed');
            }
        });
        
        // Show/hide form steps
        document.querySelectorAll('.form-step').forEach((formStep, index) => {
            if (index + 1 === currentStep) {
                formStep.classList.add('active');
            } else {
                formStep.classList.remove('active');
            }
        });
        
        // Update buttons
        updateButtons();
    }
    
    // Update button states
    function updateButtons() {
        const prevButton = document.querySelector('.prev-step');
        const nextButton = document.querySelector('.next-step');
        
        if (prevButton) {
            if (currentStep === 1) {
                prevButton.style.visibility = 'hidden';
            } else {
                prevButton.style.visibility = 'visible';
            }
        }
        
        if (nextButton) {
            if (currentStep === totalSteps) {
                nextButton.textContent = 'Confirm Booking';
            } else {
                nextButton.textContent = 'Next';
            }
        }
    }
    
    // Next step button
    document.querySelectorAll('.next-step').forEach(button => {
        button.addEventListener('click', function() {
            if (validateCurrentStep()) {
                if (currentStep < totalSteps) {
                    currentStep++;
                    updateSteps();
                } else {
                    submitBooking();
                }
            }
        });
    });
    
    // Previous step button
    document.querySelectorAll('.prev-step').forEach(button => {
        button.addEventListener('click', function() {
            if (currentStep > 1) {
                currentStep--;
                updateSteps();
            }
        });
    });
    
    // Validate current step
    function validateCurrentStep() {
        switch(currentStep) {
            case 1:
                return validateCarSelection();
            case 2:
                return validateDates();
            case 3:
                return validatePersonalInfo();
            case 4:
                return true;
            default:
                return true;
        }
    }
    
    // Car selection validation
    function validateCarSelection() {
        const selectedCar = document.querySelector('.car-option.selected');
        if (!selectedCar) {
            showAlert('Please select a car', 'error');
            return false;
        }
        return true;
    }
    
    // Dates validation
    function validateDates() {
        const pickupDate = document.getElementById('pickup-date').value;
        const returnDate = document.getElementById('return-date').value;
        
        if (!pickupDate || !returnDate) {
            showAlert('Please select both pickup and return dates', 'error');
            return false;
        }
        
        const pickup = new Date(pickupDate);
        const returnD = new Date(returnDate);
        
        if (returnD <= pickup) {
            showAlert('Return date must be after pickup date', 'error');
            return false;
        }
        
        return true;
    }
    
    // Personal info validation
    function validatePersonalInfo() {
        const inputs = document.querySelectorAll('#step3 input[required]');
        for (let input of inputs) {
            if (!input.value.trim()) {
                showAlert(`Please fill in ${input.placeholder}`, 'error');
                input.focus();
                return false;
            }
        }
        return true;
    }
    
    // Car selection
    document.querySelectorAll('.car-option').forEach(option => {
        option.addEventListener('click', function() {
            // Remove selected class from all options
            document.querySelectorAll('.car-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Add selected class to clicked option
            this.classList.add('selected');
            
            // Update sidebar preview
            updateCarPreview(this);
            
            // Update price calculation
            calculatePrice();
        });
    });
    
    // Update car preview in sidebar
    function updateCarPreview(carOption) {
        const carImage = carOption.querySelector('img').src;
        const carName = carOption.querySelector('h4').textContent;
        const carPrice = carOption.querySelector('.price').textContent;
        
        document.querySelector('.selected-car-preview img').src = carImage;
        document.querySelector('.selected-car-preview h4').textContent = carName;
        document.querySelector('#car-price').textContent = carPrice;
    }
    
    // Calculate price
    function calculatePrice() {
        const priceText = document.querySelector('#car-price').textContent;
        const dailyPrice = parseInt(priceText.replace(/[^0-9]/g, ''));
        
        const pickupDate = new Date(document.getElementById('pickup-date').value);
        const returnDate = new Date(document.getElementById('return-date').value);
        
        if (pickupDate && returnDate) {
            const diffTime = Math.abs(returnDate - pickupDate);
            const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
            
            const carRental = dailyPrice * days;
            const insurance = 200 * days;
            const serviceFee = 100;
            const total = carRental + insurance + serviceFee;
            
            // Update price breakdown
            document.querySelector('.price-item:nth-child(1) span:last-child').textContent = `₹${carRental}`;
            document.querySelector('.price-item:nth-child(2) span:last-child').textContent = `₹${insurance}`;
            document.querySelector('.price-item:nth-child(3) span:last-child').textContent = `₹${serviceFee}`;
            document.querySelector('.price-item.total span:last-child').textContent = `₹${total}`;
            
            // Update booking summary
            document.querySelector('.total-amount').textContent = `₹${total}`;
            
            // Update days in summary
            document.querySelector('.summary-item:nth-child(2) span:last-child').textContent = 
                `${days} day${days > 1 ? 's' : ''} (${formatDate(pickupDate)} - ${formatDate(returnDate)})`;
        }
    }
    
    // Format date
    function formatDate(date) {
        return date.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
        });
    }
    
    // Date change listeners
    document.getElementById('pickup-date')?.addEventListener('change', calculatePrice);
    document.getElementById('return-date')?.addEventListener('change', calculatePrice);
    
    // Set minimum date for pickup (tomorrow)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const minDate = tomorrow.toISOString().split('T')[0];
    
    const pickupDateInput = document.getElementById('pickup-date');
    if (pickupDateInput) {
        pickupDateInput.min = minDate;
        pickupDateInput.value = minDate;
    }
    
    // Set minimum date for return (pickup date + 1)
    if (pickupDateInput) {
        pickupDateInput.addEventListener('change', function() {
            const returnDateInput = document.getElementById('return-date');
            const nextDay = new Date(this.value);
            nextDay.setDate(nextDay.getDate() + 1);
            returnDateInput.min = nextDay.toISOString().split('T')[0];
            
            if (!returnDateInput.value || new Date(returnDateInput.value) <= new Date(this.value)) {
                returnDateInput.value = nextDay.toISOString().split('T')[0];
            }
            
            calculatePrice();
        });
    }
    
    // Initialize price calculation
    calculatePrice();
    
    // Submit booking
    function submitBooking() {
        const form = document.getElementById('booking-form');
        const formData = new FormData(form);
        
        // Show loading
        showAlert('Processing your booking...', 'info');
        
        // Simulate API call
        setTimeout(() => {
            showAlert('Booking confirmed successfully!', 'success');
            
            // Show success message
            document.querySelector('.booking-form').innerHTML = `
                <div class="success-message">
                    <div class="success-icon">
                        <i class="fas fa-check"></i>
                    </div>
                    <h3>Booking Confirmed!</h3>
                    <p>Your booking has been successfully confirmed. You will receive a confirmation email shortly.</p>
                    <div class="booking-details">
                        <p><strong>Booking ID:</strong> #BK${Math.random().toString().slice(2, 8)}</p>
                        <p><strong>Car:</strong> ${document.querySelector('.selected-car-preview h4').textContent}</p>
                        <p><strong>Total Amount:</strong> ${document.querySelector('.total-amount').textContent}</p>
                    </div>
                    <div class="action-buttons">
                        <a href="cars.html" class="btn btn-outline">Book Another Car</a>
                        <a href="index.html" class="btn btn-primary">Back to Home</a>
                    </div>
                </div>
            `;
        }, 2000);
    }
    
    // Insurance option selection
    document.querySelectorAll('.insurance-option').forEach(option => {
        option.addEventListener('click', function() {
            document.querySelectorAll('.insurance-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            this.classList.add('selected');
            
            // Update price if insurance changed
            const insuranceType = this.querySelector('input').value;
            // You can add logic here to adjust insurance price
        });
    });
    
    // Payment method selection
    document.querySelectorAll('.payment-method').forEach(method => {
        method.addEventListener('click', function() {
            document.querySelectorAll('.payment-method').forEach(m => {
                m.classList.remove('selected');
            });
            this.classList.add('selected');
        });
    });
    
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
        } else {
            alertDiv.style.background = '#3b82f6';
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
    
    // Add CSS for animations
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
        
        .action-buttons {
            display: flex;
            gap: 1rem;
            justify-content: center;
            margin-top: 2rem;
        }
        
        .booking-details {
            background: #f9fafb;
            padding: 1.5rem;
            border-radius: 8px;
            margin: 1.5rem 0;
            text-align: left;
        }
        
        .booking-details p {
            margin-bottom: 0.5rem;
        }
    `;
    document.head.appendChild(style);
    
    // Initialize
    updateSteps();
});