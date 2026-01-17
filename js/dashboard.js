// Logout functionality
        document.getElementById('logoutBtn').addEventListener('click', function() {
            if (confirm('Are you sure you want to logout?')) {
                alert('Logging out... Redirecting to login page.');
                // In a real app, you would redirect to logout URL
                // window.location.href = '/logout';
            }
        });
        
        // Cancel order modal functionality
        let currentBookingId = '';
        
        function openCancelModal(bookingId) {
            currentBookingId = bookingId;
            document.getElementById('bookingIdText').textContent = '#' + bookingId;
            document.getElementById('cancelModal').style.display = 'flex';
        }
        
        function closeCancelModal() {
            document.getElementById('cancelModal').style.display = 'none';
        }
        
        function confirmCancel() {
            alert(`Booking #${currentBookingId} has been cancelled.`);
            closeCancelModal();
            
            // In a real app, you would send an API request to cancel the booking
            // and then update the UI accordingly
        }
        
        // Close modal when clicking outside
        window.onclick = function(event) {
            const modal = document.getElementById('cancelModal');
            if (event.target === modal) {
                closeCancelModal();
            }
        }
        
        // Sample functionality for edit buttons
        document.querySelectorAll('.btn-edit').forEach(button => {
            button.addEventListener('click', function() {
                // Get the booking ID from the row
                const bookingId = this.closest('tr').querySelector('td:first-child').textContent;
                alert(`Editing booking ${bookingId}`);
                // In a real app, you would open an edit form/modal
            });
        });