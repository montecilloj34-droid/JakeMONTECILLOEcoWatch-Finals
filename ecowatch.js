// ══════════════════════════════
// NAVIGATION
// ══════════════════════════════
const screens = ['home','reports','new','notifs','profile','success','detail','settings'];
let navigationHistory = ['home'];

function goTo(id, sideBtn) {
  if (navigationHistory[navigationHistory.length - 1] !== id) {
    navigationHistory.push(id);
  }
  
  screens.forEach(s => {
    const el = document.getElementById('sc-'+s);
    if(el) el.classList.remove('active');
  });
  
  const target = document.getElementById('sc-'+id);
  if(target) target.classList.add('active');

  document.querySelectorAll('.s-btn').forEach(b => {
    b.classList.remove('active');
    if (b.dataset.screen === id) b.classList.add('active');
  });

  document.querySelectorAll('.bot-nav .b-btn').forEach(b => {
    b.classList.remove('active');
    if (b.dataset.screen === id) b.classList.add('active');
  });
}

function goBack() {
  navigationHistory.pop();
  const previousScreen = navigationHistory[navigationHistory.length - 1] || 'home';
  goTo(previousScreen);
}

// ══════════════════════════════
// REPORT FORM
// ══════════════════════════════
let selectedPollutionType = null;
let selectedImpact = null;

function togglePill(btn) {
  if (btn.dataset.value === 'more') {
    showMoreTypes();
    return;
  }
  document.querySelectorAll('#pollution-types .pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  selectedPollutionType = btn.dataset.value;
  validateForm();
}

function toggleImpact(btn) {
  document.querySelectorAll('#impact-btns .impact-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selectedImpact = btn.dataset.value;
  validateForm();
}

function validateForm() {
  const location = document.getElementById('location-inp');
  const submitBtn = document.getElementById('submit-btn');
  
  if (location && submitBtn) {
    const locationValue = location.value.trim();
    if (selectedPollutionType && selectedImpact && locationValue) {
      submitBtn.disabled = false;
    } else {
      submitBtn.disabled = true;
    }
  }
}

function showMoreTypes() {
  showModal('types', 'More Pollution Types', 'Additional types:\n\n• Thermal Pollution\n• Radioactive Pollution\n• Plastic Pollution\n• Agricultural Pollution\n• Visual Pollution');
}

function useCurrentLocation() {
  showToast('📍 Getting your location...');
  setTimeout(() => {
    const locationInput = document.getElementById('location-inp');
    if (locationInput) {
      locationInput.value = 'Bgry. Sagong Siang, Caloocan';
      showToast('✓ Location set');
      validateForm();
    }
  }, 1000);
}

function uploadPhoto() {
  showToast('📷 Photo upload coming soon!');
}

function submitReport() {
  if (!selectedPollutionType || !selectedImpact) {
    showToast('⚠️ Please fill all required fields');
    return;
  }
  
  const location = document.getElementById('location-inp');
  if (!location || !location.value.trim()) {
    showToast('⚠️ Please enter a location');
    return;
  }
  
  goTo('success');
  
  selectedPollutionType = null;
  selectedImpact = null;
  document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.impact-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.form-inp').forEach(i => i.value = '');
  
  updateStats();
}

function updateStats() {
  const pendingEl = document.getElementById('home-pending');
  const statPendingEl = document.getElementById('stat-pending');
  const statTotalEl = document.getElementById('stat-total');
  
  if (pendingEl) {
    const pending = parseInt(pendingEl.textContent) + 1;
    pendingEl.textContent = pending;
  }
  
  if (statPendingEl) {
    statPendingEl.textContent = (parseInt(statPendingEl.textContent) || 0) + 1;
  }
  
  if (statTotalEl) {
    statTotalEl.textContent = (parseInt(statTotalEl.textContent) || 0) + 1;
  }
}

// ══════════════════════════════
// REPORTS FILTERING & SORTING
// ══════════════════════════════
function filterReports(q) {
  const cards = document.querySelectorAll('#reports-list .r-card');
  cards.forEach(c => {
    const text = c.innerText.toLowerCase();
    c.style.display = text.includes(q.toLowerCase()) ? 'flex' : 'none';
  });
}

function filterReportsByStatus(status) {
  const cards = document.querySelectorAll('#reports-list .r-card');
  cards.forEach(c => {
    if (status === 'all' || c.dataset.status === status) {
      c.style.display = 'flex';
    } else {
      c.style.display = 'none';
    }
  });
  showToast(`Showing ${status === 'all' ? 'all' : status} reports`);
}

function filterByStatus(status) {
  goTo('reports');
  setTimeout(() => filterReportsByStatus(status), 100);
}

function toggleSortMenu() {
  showToast('Sort options: Newest, Oldest, Status');
}

// ══════════════════════════════
// NOTIFICATIONS
// ══════════════════════════════
function filterNotif(status, btn) {
  document.querySelectorAll('.filter-row .f-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('#notif-list .notif-item').forEach(item => {
    if (status === 'all' || item.dataset.status === status) {
      item.style.display = 'flex';
    } else {
      item.style.display = 'none';
    }
  });
}

function showNotifOptions() {
  showModal('notif', 'Options', 'Mark as read\nDelete notification\nTurn off notifications for this type');
}

// ══════════════════════════════
// REPORT DETAIL
// ══════════════════════════════
const reportData = [
  {
    type: 'Water Pollution',
    icon: '💧',
    iconBg: '#e3f2fd',
    status: 'pending',
    badge: 'Pending',
    badgeClass: 'b-pending',
    location: 'Blk 2, Bgry. Sagong Siang, Caloocan',
    impact: 'Medium',
    time: '6 hours ago',
    desc: 'Industrial waste discharge observed in the river. The water has turned murky with visible oil slicks on the surface.',
    timeline: [
      { icon: '📝', text: 'Report submitted', time: 'June 16, 2026 · 4:30 AM' }
    ]
  },
  {
    type: 'Land Pollution',
    icon: '🌴',
    iconBg: '#e8f5e9',
    status: 'progress',
    badge: 'Progress',
    badgeClass: 'b-progress',
    location: 'Blk 2, Bgry. Sagong Siang, Caloocan',
    impact: 'Medium',
    time: '2 hours ago',
    desc: 'Illegal dumping site discovered with construction debris and household waste piling up.',
    timeline: [
      { icon: '📝', text: 'Report submitted', time: 'June 16, 2026 · 8:30 AM' },
      { icon: '👀', text: 'Under review', time: 'June 16, 2026 · 9:00 AM' },
      { icon: '🔧', text: 'Team dispatched', time: 'June 16, 2026 · 10:00 AM', active: true }
    ]
  },
  {
    type: 'Land Pollution',
    icon: '🌴',
    iconBg: '#e8f5e9',
    status: 'resolved',
    badge: 'Resolved',
    badgeClass: 'b-resolved',
    location: 'Blk 2, Bgry. Sagong Siang, Caloocan',
    impact: 'Medium',
    time: '1 day ago',
    desc: 'Construction debris blocking drainage system has been cleared and properly disposed.',
    timeline: [
      { icon: '📝', text: 'Report submitted', time: 'June 14, 2026 · 2:30 PM' },
      { icon: '👀', text: 'Under review', time: 'June 14, 2026 · 4:15 PM' },
      { icon: '🔧', text: 'Team dispatched', time: 'June 15, 2026 · 9:00 AM' },
      { icon: '✅', text: 'Issue resolved', time: 'June 15, 2026 · 4:00 PM', active: true }
    ]
  },
  {
    type: 'Air Pollution',
    icon: '💨',
    iconBg: '#fff8e1',
    status: 'pending',
    badge: 'Pending',
    badgeClass: 'b-pending',
    location: 'Blk 2, Bgry. Sagong Siang, Caloocan',
    impact: 'High',
    time: '1 day ago',
    desc: 'Factory emissions causing thick smoke and unpleasant odor in the residential area.',
    timeline: [
      { icon: '📝', text: 'Report submitted', time: 'June 15, 2026 · 10:30 AM' }
    ]
  },
  {
    type: 'Water Pollution',
    icon: '💧',
    iconBg: '#e3f2fd',
    status: 'resolved',
    badge: 'Resolved',
    badgeClass: 'b-resolved',
    location: 'Blk 2, Bgry. Sagong Siang, Caloocan',
    impact: 'Low',
    time: '2 days ago',
    desc: 'Minor oil spill in the river has been contained and cleaned up.',
    timeline: [
      { icon: '📝', text: 'Report submitted', time: 'June 13, 2026 · 8:00 AM' },
      { icon: '👀', text: 'Under review', time: 'June 13, 2026 · 9:30 AM' },
      { icon: '🔧', text: 'Cleanup initiated', time: 'June 13, 2026 · 2:00 PM' },
      { icon: '✅', text: 'Issue resolved', time: 'June 14, 2026 · 11:00 AM', active: true }
    ]
  }
];

function showReportDetail(index) {
  const report = reportData[index] || reportData[0];
  
  const detailTitle = document.getElementById('detail-title');
  const detailIcon = document.getElementById('detail-icon');
  const detailBadge = document.getElementById('detail-badge');
  const detailLocation = document.getElementById('detail-location');
  const detailImpact = document.getElementById('detail-impact');
  const detailTime = document.getElementById('detail-time');
  const detailDesc = document.getElementById('detail-desc');
  const detailTimeline = document.getElementById('detail-timeline');
  
  if (detailTitle) detailTitle.textContent = report.type;
  if (detailIcon) {
    detailIcon.textContent = report.icon;
    detailIcon.style.background = report.iconBg;
  }
  if (detailBadge) {
    detailBadge.textContent = report.badge;
    detailBadge.className = 'badge detail-badge ' + report.badgeClass;
  }
  if (detailLocation) detailLocation.textContent = report.location;
  if (detailImpact) detailImpact.textContent = report.impact;
  if (detailTime) detailTime.textContent = report.time;
  if (detailDesc) detailDesc.textContent = report.desc;
  
  if (detailTimeline) {
    let timelineHTML = '';
    report.timeline.forEach((item) => {
      timelineHTML += `
        <div class="timeline-item">
          <div class="timeline-dot" ${item.active ? 'style="border-color:#2563eb;"' : ''}>${item.icon}</div>
          <div>
            <div class="timeline-text" ${item.active ? 'style="font-weight:600;color:#2563eb;"' : ''}>${item.text}</div>
            <div class="timeline-time">${item.time}</div>
          </div>
        </div>
      `;
    });
    detailTimeline.innerHTML = timelineHTML;
  }
  
  goTo('detail');
}

function showReportOptions() {
  showModal('options', 'Report Options', 'Edit Report\nDelete Report\nShare Report\nDownload PDF');
}

function shareReport() {
  if (navigator.share) {
    navigator.share({
      title: 'EcoWatch Report',
      text: 'Check out this pollution report on EcoWatch',
      url: window.location.href
    });
  } else {
    showToast('📋 Report link copied to clipboard!');
  }
}

// ══════════════════════════════
// MAP FUNCTIONS
// ══════════════════════════════
function locateUser() {
  showToast('📍 Finding your location...');
  setTimeout(() => {
    showToast('✓ Location found: Cogon, Bogo City');
  }, 1500);
}

// ══════════════════════════════
// PROFILE FUNCTIONS
// ══════════════════════════════
function editAvatar() {
  showToast('📷 Avatar editing coming soon!');
}

function showAchievement(title, desc) {
  showModal('achievement', title, desc);
}

function confirmLogout() {
  if (confirm('Are you sure you want to log out?')) {
    showToast('👋 Logged out successfully');
    setTimeout(() => goTo('home'), 1000);
  }
}

function confirmDeleteAccount() {
  if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
    showToast('Account deletion requested');
  }
}

// ══════════════════════════════
// SETTINGS FUNCTIONS
// ══════════════════════════════
function toggleSwitch(el) {
  el.classList.toggle('active');
  const setting = el.id.replace('toggle-', '');
  const state = el.classList.contains('active') ? 'enabled' : 'disabled';
  showToast(`${setting.charAt(0).toUpperCase() + setting.slice(1)} ${state}`);
}

function showLanguageOptions() {
  showModal('language', 'Select Language', 'English (Current)\nFilipino\nCebuano\nTagalog');
}

// ══════════════════════════════
// MODAL & TOAST
// ══════════════════════════════
function showModal(type, title, text) {
  const icons = {
    success: '✅',
    error: '❌',
    warning: '⚠️',
    info: 'ℹ️',
    achievement: '🏆',
    help: '❓',
    about: '📱',
    types: '📋',
    notif: '⚙️',
    options: '⚙️',
    language: '🌐',
    edit: '✏️',
    password: '🔐'
  };
  
  const modalIcon = document.getElementById('modal-icon');
  const modalTitle = document.getElementById('modal-title');
  const modalText = document.getElementById('modal-text');
  const modalOverlay = document.getElementById('modal-overlay');
  
  if (modalIcon) modalIcon.textContent = icons[type] || 'ℹ️';
  if (modalTitle) modalTitle.textContent = title;
  if (modalText) modalText.textContent = text;
  if (modalOverlay) modalOverlay.classList.add('active');
}

function closeModal() {
  const modalOverlay = document.getElementById('modal-overlay');
  if (modalOverlay) modalOverlay.classList.remove('active');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (toast) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
  }
}

// ══════════════════════════════
// INITIALIZATION
// ══════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  const locationInput = document.getElementById('location-inp');
  if (locationInput) {
    locationInput.addEventListener('input', validateForm);
  }
  
  const submitBtn = document.getElementById('submit-btn');
  if (submitBtn) submitBtn.disabled = true;
  
  const hour = new Date().getHours();
  let greeting = 'Good morning';
  if (hour >= 12 && hour < 17) greeting = 'Good afternoon';
  else if (hour >= 17) greeting = 'Good evening';
  
  const greetingEl = document.querySelector('.g-header div div:first-child');
  if (greetingEl && greetingEl.textContent.includes('morning')) {
    greetingEl.textContent = greeting + ',';
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
  }
});
