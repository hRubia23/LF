// Mock data for found items
const foundItems = [
  {
    id: 1,
    reference: 'LF-2026-001',
    type: 'wallet',
    icon: '💼',
    brand: 'Black Leather Wallet',
    description: 'Black leather wallet in good condition',
    location: 'Library 2nd Floor',
    date: '2026-01-28',
    displayDate: 'January 28, 2026'
  },
  {
    id: 2,
    reference: 'LF-2026-002',
    type: 'phone',
    icon: '📱',
    brand: 'Samsung Galaxy A12',
    description: 'Black smartphone with a crack on the screen',
    location: 'Cafeteria',
    date: '2026-01-27',
    displayDate: 'January 27, 2026'
  },
  {
    id: 3,
    reference: 'LF-2026-003',
    type: 'id',
    icon: '🆔',
    brand: 'School ID Card',
    description: 'White plastic ID card with maroon border',
    location: 'Classroom Building A',
    date: '2026-01-26',
    displayDate: 'January 26, 2026'
  },
  {
    id: 4,
    reference: 'LF-2026-004',
    type: 'umbrella',
    icon: '☂️',
    brand: 'Black Umbrella',
    description: 'Collapsible black umbrella with wooden handle',
    location: 'Gymnasium',
    date: '2026-01-25',
    displayDate: 'January 25, 2026'
  },
  {
    id: 5,
    reference: 'LF-2026-005',
    type: 'keys',
    icon: '🔑',
    brand: 'House Keys Bundle',
    description: 'Set of 3 brass keys with orange keychain',
    location: 'Parking Lot',
    date: '2026-01-24',
    displayDate: 'January 24, 2026'
  },
  {
    id: 6,
    reference: 'LF-2026-006',
    type: 'glasses',
    icon: '👓',
    brand: 'Ray-Ban Sunglasses',
    description: 'Brown plastic frame sunglasses',
    location: 'Corridor 3rd Floor',
    date: '2026-01-23',
    displayDate: 'January 23, 2026'
  },
  {
    id: 7,
    reference: 'LF-2026-007',
    type: 'watch',
    icon: '⌚',
    brand: 'Casio Digital Watch',
    description: 'Black watch with metal band',
    location: 'Library 1st Floor',
    date: '2026-01-22',
    displayDate: 'January 22, 2026'
  },
  {
    id: 8,
    reference: 'LF-2026-008',
    type: 'bag',
    icon: '🎒',
    brand: 'Blue Backpack',
    description: 'Navy blue school backpack with multiple pockets',
    location: 'Student Center',
    date: '2026-01-21',
    displayDate: 'January 21, 2026'
  }
];

let currentSelectedItem = null;
let filteredItems = [...foundItems];

// Screen Navigation
function showScreen(screenId) {
  const allScreens = ['splashScreen', 'menuScreen', 'registerScreen', 'searchScreen', 'detailScreen', 'claimScreen', 'confirmationScreen'];
  allScreens.forEach(screen => {
    document.getElementById(screen).classList.add('hidden');
  });
  document.getElementById(screenId).classList.remove('hidden');
}

function goToMenu() {
  showScreen('menuScreen');
}

function goToRegister() {
  showScreen('registerScreen');
}

function goToSearch() {
  filteredItems = [...foundItems];
  displayItems();
  showScreen('searchScreen');
}

function goToDetail() {
  showScreen('detailScreen');
}

function goToClaim() {
  showScreen('claimScreen');
}

// Toggle custom item type input
function toggleCustomItemType() {
  const itemType = document.getElementById('itemTypeSelect').value;
  const customGroup = document.getElementById('customItemTypeGroup');
  const customInput = document.getElementById('customItemType');
  
  if (itemType === 'other') {
    customGroup.classList.remove('hidden');
    customInput.required = true;
  } else {
    customGroup.classList.add('hidden');
    customInput.required = false;
    customInput.value = '';
  }
}

// Splash screen - click to go to menu
document.addEventListener('DOMContentLoaded', () => {
  const splashScreen = document.getElementById('splashScreen');
  splashScreen.addEventListener('click', () => {
    showScreen('menuScreen');
  });
});

// Register form submission
function submitRegisterForm(event) {
  event.preventDefault();
  
  const formData = new FormData(event.target);
  const itemType = formData.get('itemType');
  const customItemType = formData.get('customItemType');
  
  const itemData = {
    itemType: itemType === 'other' ? customItemType : itemType,
    brandColor: formData.get('brandColor'),
    description: formData.get('description'),
    locationFound: formData.get('locationFound'),
    dateTimeFound: formData.get('dateTimeFound'),
    finderName: formData.get('finderName')
  };

  console.log('Form submitted:', itemData);

  // Generate reference number
  const referenceNumber = 'LF-2026-' + String(foundItems.length + 1).padStart(3, '0');

  // Show confirmation
  showRegistrationConfirmation(referenceNumber, itemData);

  // Reset form
  event.target.reset();
}

function showRegistrationConfirmation(refNumber, data) {
  document.getElementById('confirmationIcon').textContent = '✓';
  document.getElementById('confirmationTitle').textContent = 'Item Registered Successfully!';

  const content = document.getElementById('confirmationContent');
  content.innerHTML = `
    <div class="confirmation-row">
      <span class="confirmation-label">REFERENCE NUMBER:</span>
      <span class="confirmation-value">${refNumber}</span>
    </div>
    <div class="confirmation-row">
      <span class="confirmation-label">ITEM TYPE:</span>
      <span class="confirmation-value">${data.itemType.toUpperCase()}</span>
    </div>
    <div class="confirmation-row">
      <span class="confirmation-label">BRAND/COLOR:</span>
      <span class="confirmation-value">${data.brandColor}</span>
    </div>
  `;

  const message = document.querySelector('.confirmation-message');
  message.innerHTML = `
    <strong>Please bring the item to:</strong><br>
    📍 University Student Council Office<br>
    or Student Affairs Office<br><br>
    Status: PENDING VERIFICATION<br><br>
    <em>Note: Item will be visible on the kiosk once verified by admin.</em>
  `;

  showScreen('confirmationScreen');
}

// Display items in grid
function displayItems() {
  const itemsGrid = document.getElementById('itemsGrid');
  itemsGrid.innerHTML = '';

  if (filteredItems.length === 0) {
    itemsGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #999;">No items found</div>';
    return;
  }

  filteredItems.forEach(item => {
    const itemCard = document.createElement('div');
    itemCard.className = 'item-card';
    itemCard.onclick = () => viewItemDetail(item);
    itemCard.innerHTML = `
      <div class="item-image">${item.icon}</div>
      <div class="item-content">
        <div class="item-type">${item.brand}</div>
        <div class="item-description">${item.description}</div>
        <div class="item-meta">📍 ${item.location}</div>
        <div class="item-meta">📅 ${item.displayDate}</div>
        <div class="item-reference">Ref: ${item.reference}</div>
      </div>
    `;
    itemsGrid.appendChild(itemCard);
  });
}

// View item detail
function viewItemDetail(item) {
  currentSelectedItem = item;

  document.getElementById('detailIcon').textContent = item.icon;
  document.getElementById('detailTitle').textContent = item.brand;
  document.getElementById('detailReference').textContent = item.reference;
  document.getElementById('detailType').textContent = item.type.charAt(0).toUpperCase() + item.type.slice(1);
  document.getElementById('detailBrand').textContent = item.brand;
  document.getElementById('detailDescription').textContent = item.description;
  document.getElementById('detailLocation').textContent = item.location;
  document.getElementById('detailDate').textContent = item.displayDate;

  showScreen('detailScreen');
}

// Search items
function searchItems() {
  const searchInput = document.getElementById('searchInput').value.toLowerCase();
  
  filteredItems = foundItems.filter(item => 
    item.brand.toLowerCase().includes(searchInput) ||
    item.description.toLowerCase().includes(searchInput) ||
    item.type.toLowerCase().includes(searchInput)
  );

  displayItems();
}

// Filter items by category
function filterByCategory(category) {
  // Update active button
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');

  if (category === 'all') {
    filteredItems = [...foundItems];
  } else {
    filteredItems = foundItems.filter(item => item.type === category);
  }

  displayItems();
}

// Apply multiple filters
function filterItems() {
  const category = document.getElementById('filterCategory').value;
  const dateFilter = document.getElementById('filterDate').value;
  const locationFilter = document.getElementById('filterLocation').value;

  filteredItems = foundItems.filter(item => {
    let matches = true;

    // Category filter
    if (category && item.type !== category) {
      matches = false;
    }

    // Date filter
    if (dateFilter && matches) {
      const itemDate = new Date(item.date);
      const today = new Date();
      const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
      const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

      switch(dateFilter) {
        case 'today':
          if (itemDate.toDateString() !== today.toDateString()) matches = false;
          break;
        case 'week':
          if (itemDate < weekAgo) matches = false;
          break;
        case 'month':
          if (itemDate < monthAgo) matches = false;
          break;
        case 'older':
          if (itemDate > monthAgo) matches = false;
          break;
      }
    }

    return matches;
  });

  displayItems();
}

// Claim form submission
function submitClaimForm(event) {
  event.preventDefault();

  const formData = new FormData(event.target);
  const claimData = {
    claimantName: formData.get('claimantName'),
    courseYear: formData.get('courseYear'),
    phoneNumber: formData.get('phoneNumber'),
    email: formData.get('email'),
    proofDetails: formData.get('proofDetails')
  };

  console.log('Claim submitted:', claimData);

  // Generate claim number
  const claimNumber = 'CL-2026-' + String(Math.floor(Math.random() * 1000)).padStart(3, '0');

  // Show confirmation
  document.getElementById('confirmationIcon').textContent = '✓';
  document.getElementById('confirmationTitle').textContent = 'Claim Request Submitted!';

  const content = document.getElementById('confirmationContent');
  content.innerHTML = `
    <div class="confirmation-row">
      <span class="confirmation-label">CLAIM NUMBER:</span>
      <span class="confirmation-value">${claimNumber}</span>
    </div>
    <div class="confirmation-row">
      <span class="confirmation-label">ITEM REFERENCE:</span>
      <span class="confirmation-value">${currentSelectedItem.reference}</span>
    </div>
  `;

  const message = document.querySelector('.confirmation-message');
  message.innerHTML = `
    We will verify your ownership details and notify you via email or SMS within 24-48 hours. If approved, you will receive a claim code to pick up your item at the University Student Council Office.
  `;

  showScreen('confirmationScreen');

  // Reset form
  event.target.reset();
}
