// Admin Panel - Main Navigation & Modal Handler
let currentAction = null;

// Check if user is logged in
function checkLogin() {
  const userData = sessionStorage.getItem('adminUser') || localStorage.getItem('adminUser');
  
  if (!userData) {
    // Not logged in, redirect to login page
    window.location.href = './login.html';
    return;
  }

  // User is logged in, display their info
  const user = JSON.parse(userData);
  document.getElementById('displayName').textContent = user.name;
  document.getElementById('displayRole').textContent = user.role;
}

function loadSection(sectionId) {
  const contentContainer = document.getElementById('contentContainer');
  const pageTitle = document.getElementById('pageTitle');
  
  // Update sidebar active state
  document.querySelectorAll('.sidebar-item').forEach(item => {
    item.classList.remove('active');
  });
  event.target.classList.add('active');

  const sectionFile = `./sections/${sectionId}.html`;
  const titles = {
    'dashboard': 'Dashboard',
    'pending-items': 'Pending Items',
    'verify-item': 'Verify Item',
    'claim-requests': 'Claim Requests',
    'claim-verification': 'Review Claim Request',
    'claim-pickup': 'Item Pickup Verification'
  };
  
  pageTitle.textContent = titles[sectionId] || 'Dashboard';

  // Load section content via AJAX
  fetch(sectionFile)
    .then(response => response.text())
    .then(html => {
      contentContainer.innerHTML = html;
      // Re-attach event listeners if needed
      attachSectionEvents(sectionId);
    })
    .catch(error => {
      contentContainer.innerHTML = `<div style="padding: 30px; text-align: center; color: #e74c3c;">Error loading section: ${error.message}</div>`;
      console.error('Error loading section:', error);
    });
}

function attachSectionEvents(sectionId) {
  // Attach specific event listeners for each section
  // This will be extended as needed
}

// Modal Handling
function showConfirmModal(title, message, onConfirm) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalMessage').textContent = message;
  currentAction = onConfirm;
  document.getElementById('confirmModal').classList.add('show');
}

function closeModal() {
  document.getElementById('confirmModal').classList.remove('show');
  currentAction = null;
}

function confirmAction() {
  if (currentAction) {
    currentAction();
  }
  closeModal();
}

// Close modal on background click
document.addEventListener('click', (e) => {
  const modal = document.getElementById('confirmModal');
  if (e.target === modal) {
    closeModal();
  }
});

// Logout
function logout() {
  if (confirm('Are you sure you want to logout?')) {
    // Clear login data
    localStorage.removeItem('adminUser');
    sessionStorage.removeItem('adminUser');
    
    // Redirect to login page
    window.location.href = './login.html';
  }
}

// Initialize - Check login then load dashboard
document.addEventListener('DOMContentLoaded', () => {
  checkLogin();
  loadSection('dashboard');
});
