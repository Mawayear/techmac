// Initialize Formspree
window.formspree = window.formspree || function () { (formspree.q = formspree.q || []).push(arguments); };

// Initialize contact form
formspree('initForm', { formElement: '#contactForm', formId: 'mbdwblpe' });

// Initialize online service form
formspree('initForm', { formElement: '#onlineServiceForm', formId: 'mbdwblpe' });

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    if (hamburger) hamburger.classList.remove('active');
    if (navMenu) navMenu.classList.remove('active');
}));

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Working hours status updater - UPDATED (Closes at 8PM)
function updateWorkingStatus() {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const hour = now.getHours();
    const minutes = now.getMinutes();
    const currentTime = hour + minutes / 60;
    
    const statusBadge = document.getElementById('statusBadge');
    if (statusBadge) {
        // Closed on Sunday (day 0)
        if (day === 0) {
            statusBadge.className = 'status-badge closed';
            statusBadge.innerHTML = '<i class="fas fa-circle"></i> Currently Closed (Sunday)';
        }
        // Open Monday-Saturday 8AM - 8PM (20:00)
        else if (currentTime >= 8 && currentTime < 20) {
            statusBadge.className = 'status-badge open';
            statusBadge.innerHTML = '<i class="fas fa-circle"></i> Currently Open';
        } else {
            statusBadge.className = 'status-badge closed';
            const closeTime = hour >= 20 ? 'Closed (After 8PM)' : 'Closed (Before 8AM)';
            statusBadge.innerHTML = '<i class="fas fa-circle"></i> Currently Closed';
        }
    }
}
updateWorkingStatus();
// Update every minute to be accurate
setInterval(updateWorkingStatus, 60000);

// Dark Mode Toggle - FIXED
const darkModeToggle = document.getElementById('darkModeToggle');
if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const icon = darkModeToggle.querySelector('i');
        if (document.body.classList.contains('dark-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
            localStorage.setItem('darkMode', 'enabled');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
            localStorage.setItem('darkMode', 'disabled');
        }
    });
    
    // Load saved dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode === 'enabled') {
        document.body.classList.add('dark-mode');
        darkModeToggle.querySelector('i').classList.remove('fa-moon');
        darkModeToggle.querySelector('i').classList.add('fa-sun');
    }
}

// Close Announcement Bar
const closeAnnouncement = document.querySelector('.close-announcement');
const announcementBar = document.getElementById('announcementBar');
if (closeAnnouncement) {
    closeAnnouncement.addEventListener('click', () => {
        announcementBar.style.display = 'none';
    });
}

// Visit Counter
let visits = localStorage.getItem('pageVisits') || 0;
visits++;
localStorage.setItem('pageVisits', visits);
const visitCountSpan = document.getElementById('visitCount');
if (visitCountSpan) visitCountSpan.innerText = visits;

// Share Functions - FIXED with correct WhatsApp number
window.shareOnFacebook = function() {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank');
};
window.shareOnTwitter = function() {
    window.open(`https://twitter.com/intent/tweet?text=Check%20out%20MacableTech%20Cyber%20Cafe%20in%20Likoni!&url=${encodeURIComponent(window.location.href)}`, '_blank');
};
window.shareOnWhatsApp = function() {
    window.open(`https://wa.me/254758558755?text=${encodeURIComponent('Check out MacableTech Cyber Cafe: ' + window.location.href)}`, '_blank');
};
window.copyPageLink = function() {
    navigator.clipboard.writeText(window.location.href);
    alert('Link copied to clipboard! Share it with your friends.');
};

// WhatsApp Templates - FIXED with correct WhatsApp number
const templateBtns = document.querySelectorAll('.template-buttons button');
templateBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const msg = btn.getAttribute('data-msg');
        window.open(`https://wa.me/254758558755?text=${encodeURIComponent(msg)}`, '_blank');
    });
});

// Fix all WhatsApp links in the website
document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"]').forEach(link => {
    if (!link.href.includes('254758558755')) {
        link.href = 'https://wa.me/254758558755';
    }
});

// Feedback Modal - Show after 30 seconds
setTimeout(() => {
    const feedbackModal = document.getElementById('feedbackModal');
    if (feedbackModal && !localStorage.getItem('feedbackShown')) {
        feedbackModal.style.display = 'block';
        localStorage.setItem('feedbackShown', 'true');
    }
}, 30000);

// Close Feedback Modal
const closeFeedback = document.querySelector('.close-feedback');
if (closeFeedback) {
    closeFeedback.addEventListener('click', () => {
        document.getElementById('feedbackModal').style.display = 'none';
    });
}

// Star rating for feedback
const stars = document.querySelectorAll('.feedback-stars i');
let selectedRating = 0;
stars.forEach(star => {
    star.addEventListener('click', () => {
        selectedRating = parseInt(star.getAttribute('data-rating'));
        stars.forEach(s => {
            const rating = parseInt(s.getAttribute('data-rating'));
            if (rating <= selectedRating) {
                s.classList.remove('far');
                s.classList.add('fas');
            } else {
                s.classList.remove('fas');
                s.classList.add('far');
            }
        });
    });
});

// Submit feedback
const submitFeedback = document.querySelector('.submit-feedback');
if (submitFeedback) {
    submitFeedback.addEventListener('click', () => {
        const message = document.getElementById('feedbackMessage').value;
        if (selectedRating === 0) {
            alert('Please select a rating');
            return;
        }
        const feedbackBody = `Rating: ${selectedRating} stars%0AMessage: ${message}`;
        window.location.href = `mailto:omarimawaya02@gmail.com?subject=Customer Feedback - MacableTech&body=${feedbackBody}`;
        alert('Thank you for your feedback!');
        document.getElementById('feedbackModal').style.display = 'none';
    });
}

// Service Search
const searchInput = document.getElementById('serviceSearch');
if (searchInput) {
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach(card => {
            const title = card.querySelector('h3').innerText.toLowerCase();
            const desc = card.querySelector('p').innerText.toLowerCase();
            if (title.includes(searchTerm) || desc.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// Print Services
const printBtn = document.getElementById('printServices');
if (printBtn) {
    printBtn.addEventListener('click', () => {
        window.print();
    });
}

// File Preview
const fileUpload = document.getElementById('fileUpload');
const filePreview = document.getElementById('filePreview');
const fileName = document.getElementById('fileName');
const removeFile = document.getElementById('removeFile');

if (fileUpload) {
    fileUpload.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const maxSize = 5 * 1024 * 1024;
            if (file.size > maxSize) {
                alert('File is too large! Maximum size is 5MB.');
                fileUpload.value = '';
                filePreview.style.display = 'none';
                return;
            }
            const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/png'];
            if (!allowedTypes.includes(file.type)) {
                alert('Invalid file type! Please upload PDF, DOC, JPG, or PNG files only.');
                fileUpload.value = '';
                filePreview.style.display = 'none';
                return;
            }
            fileName.textContent = file.name;
            filePreview.style.display = 'flex';
        }
    });
}

if (removeFile) {
    removeFile.addEventListener('click', () => {
        fileUpload.value = '';
        filePreview.style.display = 'none';
    });
}

// Booking Calendar - Set minimum date to today
const bookingDate = document.getElementById('bookingDate');
if (bookingDate) {
    const today = new Date().toISOString().split('T')[0];
    bookingDate.setAttribute('min', today);
}

// Back to Top Button
const backToTop = document.getElementById('backToTop');
if (backToTop) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.style.display = 'flex';
        } else {
            backToTop.style.display = 'none';
        }
    });
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Payment Method Toggle
const paymentRadios = document.querySelectorAll('input[name="Payment Method"]');
const mpesaDetails = document.getElementById('mpesaDetails');
const bankDetails = document.getElementById('bankDetails');

if (paymentRadios.length > 0) {
    paymentRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (mpesaDetails) mpesaDetails.style.display = 'none';
            if (bankDetails) bankDetails.style.display = 'none';
            if (this.value.includes('M-Pesa') && mpesaDetails) {
                mpesaDetails.style.display = 'block';
            } else if (this.value.includes('Bank Transfer') && bankDetails) {
                bankDetails.style.display = 'block';
            }
        });
    });
}

// Terms Modal
const modal = document.getElementById('termsModal');
const termsLink = document.getElementById('termsLink');
const closeModal = document.querySelector('.close-modal');
const closeModalBtn = document.querySelector('.close-modal-btn');

if (termsLink) {
    termsLink.addEventListener('click', (e) => {
        e.preventDefault();
        if (modal) modal.style.display = 'block';
    });
}
if (closeModal) {
    closeModal.addEventListener('click', () => {
        if (modal) modal.style.display = 'none';
    });
}
if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
        if (modal) modal.style.display = 'none';
    });
}
if (modal) {
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Service card hover effect
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

console.log('MacableTech website loaded successfully!');