/* ==========================================
   IMAGE UPLOAD FUNCTIONALITY
   Handles user image upload and preview
   ========================================== */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Get DOM elements
    const imageUploadInput = document.getElementById('imageUpload');
    const heroImage = document.getElementById('heroImage');
    const imageContainer = document.getElementById('imageContainer');
    const uploadOverlay = document.getElementById('uploadOverlay');
    
    // Check if image was previously saved in localStorage
    const savedImage = localStorage.getItem('heroImage');
    
    if (savedImage) {
        // If there's a saved image, load it
        heroImage.src = savedImage;
        imageContainer.classList.remove('no-image');
    } else {
        // No saved image, show upload overlay
        imageContainer.classList.add('no-image');
    }
    
    /* ==========================================
       IMAGE UPLOAD EVENT LISTENER
       Handles file selection and preview
       ========================================== */
    imageUploadInput.addEventListener('change', function(event) {
        const file = event.target.files[0];
        
        // Check if a file was selected
        if (file) {
            // Validate file type (only images allowed)
            if (!file.type.match('image.*')) {
                alert('Please upload an image file (PNG, JPG, GIF, etc.)');
                return;
            }
            
            // Check file size (limit to 5MB)
            const maxSize = 5 * 1024 * 1024; // 5MB in bytes
            if (file.size > maxSize) {
                alert('Image is too large. Please upload an image smaller than 5MB.');
                return;
            }
            
            // Create FileReader to read the image
            const reader = new FileReader();
            
            // When file is loaded, display it
            reader.onload = function(e) {
                // Set the image source to the uploaded file
                heroImage.src = e.target.result;
                
                // Remove the no-image class to hide upload overlay by default
                imageContainer.classList.remove('no-image');
                
                // Save image to localStorage so it persists on page reload
                try {
                    localStorage.setItem('heroImage', e.target.result);
                } catch (error) {
                    console.warn('Could not save image to localStorage:', error);
                    // localStorage might be full or disabled
                }
                
                // Optional: Add a smooth fade-in animation
                heroImage.style.opacity = '0';
                setTimeout(() => {
                    heroImage.style.transition = 'opacity 0.5s ease';
                    heroImage.style.opacity = '1';
                }, 50);
            };
            
            // Handle any errors during file reading
            reader.onerror = function() {
                alert('Error reading file. Please try again.');
            };
            
            // Read the image file as a data URL
            reader.readAsDataURL(file);
        }
    });
    
    /* ==========================================
       OPTIONAL: Reset/Clear Image Function
       You can call this to clear the uploaded image
       ========================================== */
    window.clearHeroImage = function() {
        heroImage.src = '';
        imageContainer.classList.add('no-image');
        localStorage.removeItem('heroImage');
        imageUploadInput.value = ''; // Clear the input
    };
    
    /* ==========================================
       SMOOTH SCROLL FOR NAVIGATION LINKS
       Creates smooth scrolling behavior for anchor links
       ========================================== */
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Get the href attribute
            const href = this.getAttribute('href');
            
            // Check if it's an anchor link (starts with #)
            if (href.startsWith('#')) {
                e.preventDefault();
                
                // Get the target element
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                // Scroll to the target if it exists
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    /* ==========================================
       CTA BUTTONS - Add interaction feedback
       ========================================== */
    const ctaButtons = document.querySelectorAll('.cta-button, .hero-cta');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Add a ripple effect or handle booking
            console.log('CTA button clicked:', this.textContent);
            
            // You can add your booking logic here
            // For example, open a modal, redirect to a booking page, etc.
            alert('Thank you for your interest! Booking functionality can be integrated here.');
        });
    });
    
    /* ==========================================
       NAVBAR SCROLL EFFECT
       Adds shadow/style changes when scrolling
       ========================================== */
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Add extra shadow when scrolling down
        if (currentScroll > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });
    
    /* ==========================================
       CONSOLE LOG - Helpful information
       ========================================== */
    console.log('✨ Dust-N-Shine, LLC - Website Loaded Successfully!');
    console.log('📷 Click on the image area to upload your own photo');
    console.log('💾 Uploaded images are saved locally and will persist on page reload');
    console.log('🧹 To clear the saved image, call: clearHeroImage()');
});
