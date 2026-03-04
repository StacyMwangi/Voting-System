// Elections functionality
const candidates = {
  president: [
    { name: "Beatrice Ketuyon", image: "images/PK Betty.jpeg", desc: "Experienced leader focused on organizational empowerment" },
    { name: "Stanley Ndolo", image: "images/PK Ndols.jpeg", desc: "Dedicated to transparency and fair governance" }
  ],
  vice_president: [
    { name: "James Njenga", image: "images/PK James.jpeg", desc: "Advocate for innovation and progress" },
    { name: "George Mwaniki", image: "images/PK George.jpeg", desc: "Passionate about resource management" }
  ],
  treasurer: [
    { name: "Nathaniel Maina", image: "images/PK Nathaniel.jpeg", desc: "Committed to financial accountability" },
    { name: "Joyce Kamau", image: "images/PK Joyce.jpeg", desc: "Strong background in finance and budgeting" }
  ],
  secretary: [
    { name: "Collins Mogusu", image: "images/PK Collins.jpeg", desc: "Organized and detail-oriented communicator" },
    { name: "Kelvin Mwendwa", image: "images/PK Kelvin.jpeg", desc: "Focused on efficiency and teamwork" }
  ]
};

let currentPosition = '';
let selectedCandidate = '';

function startVoting(position) {
  currentPosition = position;
  const modal = document.getElementById('votingModal');
  const title = document.getElementById('modalTitle');
  const candidatesList = document.getElementById('candidatesList');
  
  title.textContent = `Vote for ${position.replace('_', ' ').toUpperCase()}`;
  
  candidatesList.innerHTML = '';
  candidates[position].forEach((candidate, index) => {
    const candidateDiv = document.createElement('div');
    candidateDiv.className = 'candidate-option';
    candidateDiv.onclick = () => selectCandidate(index, candidateDiv);
    
    candidateDiv.innerHTML = `
      <img src="${candidate.image}" alt="${candidate.name}" class="candidate-avatar">
      <div class="candidate-info">
        <h4>${candidate.name}</h4>
        <p>${candidate.desc}</p>
      </div>
    `;
    
    candidatesList.appendChild(candidateDiv);
  });
  
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function selectCandidate(index, element) {
  document.querySelectorAll('.candidate-option').forEach(opt => {
    opt.classList.remove('selected');
  });
  element.classList.add('selected');
  selectedCandidate = index;
}

function submitVote() {
  if (selectedCandidate === '') {
    alert('Please select a candidate before submitting your vote.');
    return;
  }
  
  const candidateName = candidates[currentPosition][selectedCandidate].name;
  
  // Show success animation
  const modal = document.querySelector('.modal-content');
  modal.innerHTML = `
    <div style="text-align: center; padding: 2rem;">
      <div style="font-size: 4rem; color: var(--accent); margin-bottom: 1rem;">✅</div>
      <h2>Vote Submitted Successfully!</h2>
      <p>Your vote for <strong>${candidateName}</strong> has been recorded.</p>
      <button class="btn btn-primary" onclick="closeModal()" style="margin-top: 1rem;">Continue</button>
    </div>
  `;
  
  setTimeout(() => {
    closeModal();
  }, 3000);
}

function closeModal() {
  const modal = document.getElementById('votingModal');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
  selectedCandidate = '';
  currentPosition = '';
}

// Close modal when clicking outside
window.onclick = function(event) {
  const modal = document.getElementById('votingModal');
  if (event.target === modal) {
    closeModal();
  }
}