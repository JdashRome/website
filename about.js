// ══════════════════════════════════════
//  ABOUT.JS — Team & Profile
// ══════════════════════════════════════

// ── RENDER TEAM GRID ──
function renderTeam() {
  document.getElementById('team-grid').innerHTML = teamMembers.map(m => `
    <div class="team-card" onclick="viewProfile(${m.id})">
      <img src="${m.image}" alt="${m.name}">
      <div class="team-name">${m.name}</div>
      <div class="team-role">${m.role}</div>
    </div>`).join('');
}

// ── VIEW INDIVIDUAL PROFILE ──
function viewProfile(id) {
  const member = teamMembers.find(m => m.id === id);

  document.getElementById('profile-avatar').innerHTML = `<img src="${member.image}" alt="${member.name}">`;
  document.getElementById('profile-name').textContent         = member.name;
  document.getElementById('profile-role').textContent         = member.role;
  document.getElementById('profile-bio').textContent          = member.bio;
  document.getElementById('profile-tags').innerHTML           = member.expertise.map(e => `<span class="tag">${e}</span>`).join('');
  document.getElementById('profile-project-role').textContent = member.projectRole;

  document.getElementById('other-members').innerHTML = teamMembers.filter(m => m.id !== id).map(m => `
    <div class="member-mini" onclick="viewProfile(${m.id})">
      <div class="member-mini-avatar"><img src="${m.image}" alt="${m.name}"></div>
      <div>
        <div class="member-mini-name">${m.name}</div>
        <div class="member-mini-role">${m.role}</div>
      </div>
    </div>`).join('');

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-profile').classList.add('active');
  window.scrollTo(0, 0);
}
