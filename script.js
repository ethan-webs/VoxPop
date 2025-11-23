// VoxPop Landing Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive features
    initializePollWidgets();
    initializeSmoothScrolling();
    initializeAnimations();
    initializeTabs();
    initializeRealTimeUpdates();
});

// Initialize poll widgets with interactive functionality
function initializePollWidgets() {
    const pollOptions = document.querySelectorAll('.poll-option');
    
    pollOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from all options
            pollOptions.forEach(opt => opt.classList.remove('active'));
            
            // Add active class to clicked option
            this.classList.add('active');
            
            // Simulate vote submission
            simulateVoteSubmission(this);
        });
        
        // Add hover effects
        option.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
            this.style.transition = 'transform 0.2s ease';
        });
        
        option.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
}

// Simulate vote submission and update results
function simulateVoteSubmission(selectedOption) {
    const pollContainer = selectedOption.closest('.poll-widget');
    const allOptions = pollContainer.querySelectorAll('.poll-option');
    
    // Generate new random percentages that add up to 100%
    const percentages = generateRandomPercentages(allOptions.length);
    
    // Update each option with new percentage
    allOptions.forEach((option, index) => {
        const percentageElement = option.querySelector('.option-percentage');
        const fillElement = option.querySelector('.option-fill');
        
        // Animate the percentage change
        animatePercentage(percentageElement, percentages[index]);
        
        // Animate the bar fill
        setTimeout(() => {
            fillElement.style.width = percentages[index] + '%';
        }, 300);
    });
    
    // Update response count
    updateResponseCount(pollContainer);
    
    // Show thank you message
    showThankYouMessage(selectedOption);
}

// Generate random percentages that add up to 100%
function generateRandomPercentages(count) {
    const percentages = [];
    let remaining = 100;
    
    for (let i = 0; i < count - 1; i++) {
        const max = remaining - (count - i - 1);
        const percentage = Math.floor(Math.random() * max) + 1;
        percentages.push(percentage);
        remaining -= percentage;
    }
    
    percentages.push(remaining);
    return percentages.sort(() => Math.random() - 0.5); // Shuffle the array
}

// Animate percentage change
function animatePercentage(element, targetPercentage) {
    const startPercentage = parseInt(element.textContent);
    const duration = 1000;
    const startTime = performance.now();
    
    function updatePercentage(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const currentPercentage = Math.round(
            startPercentage + (targetPercentage - startPercentage) * progress
        );
        
        element.textContent = currentPercentage + '%';
        
        if (progress < 1) {
            requestAnimationFrame(updatePercentage);
        }
    }
    
    requestAnimationFrame(updatePercentage);
}

// Update response count
function updateResponseCount(pollContainer) {
    const responseElement = pollContainer.querySelector('.poll-footer small');
    if (responseElement) {
        const currentCount = parseInt(responseElement.textContent.match(/\d+/)[0]);
        const newCount = currentCount + Math.floor(Math.random() * 5) + 1;
        
        // Animate count change
        animateCountChange(responseElement, currentCount, newCount);
    }
}

// Animate count change
function animateCountChange(element, startCount, endCount) {
    const duration = 800;
    const startTime = performance.now();
    
    function updateCount(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const currentCount = Math.round(startCount + (endCount - startCount) * progress);
        element.innerHTML = element.innerHTML.replace(/\d+/, currentCount);
        
        if (progress < 1) {
            requestAnimationFrame(updateCount);
        }
    }
    
    requestAnimationFrame(updateCount);
}

// Show thank you message
function showThankYouMessage(selectedOption) {
    const pollContainer = selectedOption.closest('.poll-widget');
    const thankYouDiv = document.createElement('div');
    thankYouDiv.className = 'thank-you-message';
    thankYouDiv.innerHTML = `
        <div class="alert alert-success alert-dismissible fade show" role="alert">
            <i class="fas fa-check-circle me-2"></i>
            Thank you for your vote! Results are updating in real-time.
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    // Insert after poll options
    const pollOptions = pollContainer.querySelector('.poll-options');
    pollOptions.insertAdjacentElement('afterend', thankYouDiv);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (thankYouDiv.parentNode) {
            thankYouDiv.remove();
        }
    }, 5000);
}

// Initialize smooth scrolling for navigation links
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Initialize scroll animations
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.embed-example, .testimonial-card, .chart-container');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Initialize tab functionality
function initializeTabs() {
    const tabButtons = document.querySelectorAll('[data-bs-toggle="tab"]');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Add loading state
            const tabPane = document.querySelector(this.getAttribute('data-bs-target'));
            if (tabPane) {
                tabPane.style.opacity = '0.7';
                tabPane.style.transition = 'opacity 0.3s ease';
                
                setTimeout(() => {
                    tabPane.style.opacity = '1';
                }, 300);
            }
        });
    });
}

// Initialize real-time updates for poll widgets
function initializeRealTimeUpdates() {
    // Simulate real-time updates every 30 seconds
    setInterval(() => {
        updateAllPollWidgets();
    }, 30000);
}

// Update all poll widgets with new data
function updateAllPollWidgets() {
    const pollWidgets = document.querySelectorAll('.poll-widget');
    
    pollWidgets.forEach(widget => {
        const options = widget.querySelectorAll('.poll-option');
        const percentages = generateRandomPercentages(options.length);
        
        options.forEach((option, index) => {
            const percentageElement = option.querySelector('.option-percentage');
            const fillElement = option.querySelector('.option-fill');
            
            // Only update if not recently interacted with
            if (!option.classList.contains('active')) {
                animatePercentage(percentageElement, percentages[index]);
                fillElement.style.width = percentages[index] + '%';
            }
        });
        
        // Update response count
        updateResponseCount(widget);
    });
}

// Scroll to section function (for external calls)
function scrollToSection(sectionId) {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .poll-option {
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .poll-option.active {
        background: rgba(25, 118, 210, 0.1);
        border-radius: 8px;
        padding: 10px;
        margin: -10px;
    }
    
    .poll-option:hover {
        background: rgba(25, 118, 210, 0.05);
        border-radius: 8px;
        padding: 10px;
        margin: -10px;
    }
    
    .embed-example,
    .testimonial-card,
    .chart-container {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .embed-example.animate-in,
    .testimonial-card.animate-in,
    .chart-container.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .thank-you-message {
        margin-top: 15px;
    }
    
    .alert {
        border-radius: 8px;
        border: none;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    
    .btn-close {
        background: none;
        border: none;
        font-size: 1.2rem;
        opacity: 0.7;
    }
    
    .btn-close:hover {
        opacity: 1;
    }
`;
document.head.appendChild(style);

// Add some additional interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Add click effects to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
    
    // Add hover effects to cards
    const cards = document.querySelectorAll('.embed-example, .testimonial-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
        });
    });
});

// Console welcome message
console.log(`
🎉 Welcome to VoxPop!
📊 Interactive polls and data visualizations
🚀 Built with modern web technologies
💡 Check out the live poll widgets above!
`);
