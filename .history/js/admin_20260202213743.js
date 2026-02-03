// Admin Panel Logic
let currentAction = null;

// Section Navigation
function showSection(sectionId) {
  // Hide all sections
  document.querySelectorAll('.content-section').forEach(section => {
    section.classList.add('hidden');
  });

  // Show selected section
  document.getElementById(sectionId).classList.remove('hidden');

  // Update page title
  const titles = {
    'dashboard': 'Dashboard',
    'pending-items': 'Pending Items',
    'verify-item': 'Verify Item',
    'claim-requests': 'Claim Requests',
    'claim-verification': 'Review Claim Request',
    'claim-pickup': 'Item Pickup Verification'
  };
  document.getElementById('pageTitle').textContent = titles[sectionId] || 'Dashboard';

  // Update sidebar
  document.querySelectorAll('.sidebar-item').forEach(item => {
    item.classList.remove('active');
  });
  event.target.classList.add('active');
}

// View Pending Item
function viewPendingItem(reference) {
  showVerifyItemPanel(reference);
}

function showVerifyItemPanel(reference) {
  // Simulate loading item data
  const itemData = {
    'LF-2026-009': {
      type: 'Wallet',
      brand: 'Brown leather wallet',
      desc: 'Brown leather wallet with multiple card slots',
      location: 'Library 2nd Floor',
      date: 'January 30, 2026',
      finder: 'Anonymous'
    },
    'LF-2026-010': {
      type: 'Phone',
      brand: 'iPhone 13 Pro',
      desc: 'Silver iPhone 13 Pro with cracked screen',
      location: 'Cafeteria',
      date: 'January 29, 2026',
      finder: 'Anonymous'
    }
  };

  const data = itemData[reference] || itemData['LF-2026-009'];

  document.getElementById('verifyRef').textContent = `Reference: ${reference}`;
  document.getElementById('verifyType').textContent = data.type;
  document.getElementById('verifyBrand').textContent = data.brand;
  document.getElementById('verifyDesc').textContent = data.desc;
  document.getElementById('verifyLoc').textContent = data.location;
  document.getElementById('verifyDate').textContent = data.date;
  document.getElementById('verifyFinder').textContent = data.finder;

  showSection('verify-item');
}

function approveItemVerification(reference) {
  showConfirmModal(
    'Confirm Item Verification',
    `Are you sure you want to verify and mark item ${reference} as available?`,
    () => {
      console.log(`Item ${reference} verified and marked available`);
      alert(`✓ Item ${reference} has been verified and is now AVAILABLE on the kiosk!`);
      showSection('pending-items');
    }
  );
}

// Claim Verification
function showClaimVerificationPanel(claimNumber) {
  // Simulate loading claim data
  const claimData = {
    'CL-2026-001': {
      name: 'Juan Dela Cruz',
      id: '2021-12345',
      course: 'BSCS 3rd Year',
      phone: '09123456789',
      email: 'juan@email.com',
      proof: 'May BDO ATM card, Student ID ko (2021-12345), ₱200 pesos, at may sticker ng One Piece sa loob'
    },
    'CL-2026-002': {
      name: 'Maria Garcia',
      id: '2021-54321',
      course: 'BS Psychology 2nd Year',
      phone: '09987654321',
      email: 'maria@email.com',
      proof: 'May maroon Samsung phone case, broken screen sa left side, may photos inside'
    }
  };

  const data = claimData[claimNumber] || claimData['CL-2026-001'];

  document.getElementById('claimVerifyRef').textContent = `Claim: ${claimNumber} | Item: LF-2026-001`;
  document.getElementById('claimVerifyName').textContent = data.name;
  document.getElementById('claimVerifyID').textContent = data.id;
  document.getElementById('claimVerifyCourse').textContent = data.course;
  document.getElementById('claimVerifyPhone').textContent = data.phone;
  document.getElementById('claimVerifyEmail').textContent = data.email;
  document.getElementById('claimVerifyProof').textContent = `"${data.proof}"`;

  showSection('claim-verification');
}

function approveClaim(claimNumber) {
  showConfirmModal(
    'Approve Claim Request',
    `Generate claim code and send notification to claimant?`,
    () => {
      const claimCode = `CLAIM-2026-${Math.floor(Math.random() * 1000)}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
      alert(`✓ Claim ${claimNumber} APPROVED!\n\nClaim Code: ${claimCode}\n\nNotification sent via email & SMS.`);
      showSection('claim-requests');
    }
  );
}

function rejectClaim(claimNumber) {
  showConfirmModal(
    'Reject Claim Request',
    `Are you sure you want to reject this claim? The claimant will be notified.`,
    () => {
      alert(`✗ Claim ${claimNumber} has been REJECTED.\n\nNotification sent to claimant.`);
      showSection('claim-requests');
    }
  );
}

// Claim Pickup
function showClaimPickupPanel(claimNumber) {
  // Simulate loading pickup data
  const pickupData = {
    'CL-2026-001': {
      name: 'Juan Dela Cruz',
      id: '2021-12345',
      course: 'BSCS 3rd Year',
      phone: '09123456789'
    }
  };

  const data = pickupData[claimNumber] || pickupData['CL-2026-001'];

  document.getElementById('pickupRef').textContent = `Claim: ${claimNumber}`;
  document.getElementById('pickupName').textContent = data.name;
  document.getElementById('pickupID').textContent = data.id;
  document.getElementById('pickupCourse').textContent = data.course;
  document.getElementById('pickupPhone').textContent = data.phone;

  showSection('claim-pickup');
}

function verifyClaimCode() {
  const code = document.getElementById('claimCodeInput').value;
  if (code.startsWith('CLAIM-')) {
    alert('✓ Claim code verified successfully!');
  } else {
    alert('✗ Invalid claim code');
  }
}

function releaseItemConfirm(claimNumber) {
  showConfirmModal(
    'Confirm Item Release',
    `Release this item to the claimant? This action cannot be undone.`,
    () => {
      alert(`✓ Item has been RELEASED to claimant!\n\nClaim: ${claimNumber}\nStatus: CLAIMED`);
      showSection('claim-pickup');
    }
  );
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
    alert('You have been logged out.');
    // Redirect to login page
    // window.location.href = '../login.html';
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  // Show dashboard on load
  showSection('dashboard');
});
