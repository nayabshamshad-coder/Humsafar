// Tab switching functionality
document.addEventListener('DOMContentLoaded', function() {
    // Tab switching
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Show corresponding content
            const tabId = button.getAttribute('data-tab') + '-tab';
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Flight search form submission
    const flightForm = document.getElementById('flightSearchForm');
    if (flightForm) {
        flightForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const from = this.querySelector('input[placeholder="Departure city"]').value;
            const to = this.querySelector('input[placeholder="Destination city"]').value;
            const departure = this.querySelector('input[type="date"]').value;
            const travelers = this.querySelector('select').value;
            
            // In a real app, this would make an API call
            // For now, show alert
            alert(`Searching flights:\nFrom: ${from}\nTo: ${to}\nDate: ${departure}\nTravelers: ${travelers}`);
            
            // Here you would redirect to flights.html with search parameters
            // window.location.href = `flights.html?from=${from}&to=${to}&date=${departure}`;
        });
    }
    
    // Set minimum date to today for date inputs
    const today = new Date().toISOString().split('T')[0];
    document.querySelectorAll('input[type="date"]').forEach(input => {
        input.setAttribute('min', today);
    });
    
    // Auto-fill return date (7 days after departure)
    const departureInput = document.querySelector('input[type="date"]');
    const returnInput = document.querySelectorAll('input[type="date"]')[1];
    
    if (departureInput && returnInput) {
        departureInput.addEventListener('change', function() {
            if (this.value) {
                const departureDate = new Date(this.value);
                const returnDate = new Date(departureDate);
                returnDate.setDate(returnDate.getDate() + 7);
                returnInput.value = returnDate.toISOString().split('T')[0];
                returnInput.setAttribute('min', this.value);
            }
        });
    }
});