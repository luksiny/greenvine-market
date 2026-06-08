import './style.css';

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Mobile Menu Toggle Logic ---
    const menuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const hamburgerIcon = document.getElementById('hamburger-icon');
    const closeIcon = document.getElementById('close-icon');

    if (menuButton && mobileMenu && hamburgerIcon && closeIcon) {
        menuButton.addEventListener('click', () => {
            // Toggle the visibility of the mobile menu
            mobileMenu.classList.toggle('hidden');
            
            // Toggle the display of the hamburger/close icons
            hamburgerIcon.classList.toggle('hidden');
            closeIcon.classList.toggle('hidden');
            
            // Set aria-expanded attribute for accessibility
            const isExpanded = mobileMenu.classList.contains('hidden') ? 'false' : 'true';
            menuButton.setAttribute('aria-expanded', isExpanded);
        });
    }


    // --- 2. Dynamic Footer Year Logic (for copyright date) ---
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        const currentYear = new Date().getFullYear();
        yearSpan.textContent = currentYear;
    }
});

 // --- 3. Initialize Product Filtering (only on the products page) ---
    const productGrid = document.getElementById('product-grid');
    if (productGrid) {
        setupProductFiltering();
    };



/**
 * Sets up the event listeners for product filtering controls.
 * NOTE: This is a client-side (front-end) filter, hiding/showing divs.
 */
function setupProductFiltering() {
    const productGrid = document.getElementById('product-grid');
    const filterSidebar = document.getElementById('filter-sidebar');
    if (!productGrid || !filterSidebar) return; // Exit if not on the products page

    // Get all filter checkboxes and the Apply/Clear buttons
    const filterControls = filterSidebar.querySelectorAll('input[type="checkbox"]');
    const applyButton = filterSidebar.querySelector('button.bg-green-600');
    const clearButton = filterSidebar.querySelector('button.bg-gray-200');

    // Attach listeners to controls (live update on change)
    filterControls.forEach(control => {
        control.addEventListener('change', applyFilters);
    });

    // Attach listeners to buttons
    applyButton.addEventListener('click', applyFilters);
    clearButton.addEventListener('click', clearFilters);

    /**
     * Executes the main filtering logic based on checked checkboxes.
     */
    function applyFilters() {
        // 1. Get currently selected filter criteria
        const selectedCategories = Array.from(filterSidebar.querySelectorAll('input[name="category"]:checked')).map(c => c.value);
        const selectedValues = Array.from(filterSidebar.querySelectorAll('input[name="value"]:checked')).map(v => v.value);

        // 2. Iterate through all products in the grid
        const products = productGrid.querySelectorAll('.product-card');

        products.forEach(product => {
            const productCategories = product.getAttribute('data-category').split(',');
            const productValues = product.getAttribute('data-value').split(',');

            let passesCategory = true;
            let passesValue = true;

            // Check Category Filter
            if (selectedCategories.length > 0) {
                passesCategory = productCategories.some(cat => selectedCategories.includes(cat));
            }

            // Check Ethical Value Filter
            if (selectedValues.length > 0) {
                passesValue = productValues.some(val => selectedValues.includes(val));
            }

            // Show or hide the product based on filter results
            if (passesCategory && passesValue) {
                product.classList.remove('hidden');
            } else {
                product.classList.add('hidden');
            }
        });

        // NOTE: The Price Range filter is a placeholder and not implemented in this version.
        updateResultCount();
    }

    /**
     * Clears all filter checkboxes and reapplies the filter (showing all products).
     */
    function clearFilters() {
        filterControls.forEach(control => {
            control.checked = false;
        });
        applyFilters(); // Re-run filtering to show all
    }

    /**
     * Updates the "Showing X of Y results" text.
     */
    function updateResultCount() {
        const totalProducts = productGrid.querySelectorAll('.product-card').length;
        const visibleProducts = productGrid.querySelectorAll('.product-card:not(.hidden)').length;
        const resultText = filterSidebar.closest('.lg:flex').querySelector('p.text-sm');
        
        if (resultText) {
             resultText.textContent = `Showing ${visibleProducts} of ${totalProducts} results`;
        }
    }
    
    // Initial run to calculate total results
    updateResultCount();
}


//.............................../////
// ======= Light & Dark Mode Toggle =======
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

// Apply saved theme when page loads
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeIcon.classList.replace("fa-moon", "fa-sun");
}

// Toggle theme when clicked
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeIcon.classList.replace("fa-moon", "fa-sun");
    localStorage.setItem("theme", "dark");
  } else {
    themeIcon.classList.replace("fa-sun", "fa-moon");
    localStorage.setItem("theme", "light");
  }
});

// Unregister any active service workers from previous projects or PWAs
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(function(registrations) {
    for(let registration of registrations) {
      registration.unregister();
    }
  }).catch(function(err) {
    console.log('Service Worker unregistration failed: ', err);
  });
}
