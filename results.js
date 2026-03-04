// Results page functionality
function showCharts() {
  const modal = document.getElementById('chartsModal');
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
  
  setTimeout(() => {
    renderCharts();
  }, 100);
}

function closeCharts() {
  const modal = document.getElementById('chartsModal');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

function showStatistics() {
  const modal = document.getElementById('statisticsModal');
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
  renderStatistics();
}

function closeStatistics() {
  const modal = document.getElementById('statisticsModal');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

function renderStatistics() {
  const data = {
    president: { total: 100, candidates: [{ name: 'Beatrice Ketuyon', votes: 70 }, { name: 'Stanley Ndolo', votes: 30 }] },
    vicePresident: { total: 100, candidates: [{ name: 'James Njenga', votes: 45 }, { name: 'George Mwaniki', votes: 55 }] },
    treasurer: { total: 100, candidates: [{ name: 'Nathaniel Maina', votes: 48 }, { name: 'Joyce Kamau', votes: 52 }] },
    secretary: { total: 100, candidates: [{ name: 'Collins Mogusu', votes: 66 }, { name: 'Kelvin Mwendwa', votes: 34 }] }
  };

  let html = '<div class="stats-grid">';
  
  Object.entries(data).forEach(([position, info]) => {
    const positionName = position.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
    html += `
      <div class="stat-card">
        <h3>${positionName}</h3>
        <div class="stat-summary">
          <div class="total-votes">Total Votes: ${info.total}</div>
          <div class="turnout">Turnout: 100%</div>
        </div>
        <div class="candidates-stats">`;
    
    info.candidates.forEach(candidate => {
      const percentage = ((candidate.votes / info.total) * 100).toFixed(1);
      html += `
        <div class="candidate-stat">
          <div class="candidate-name">${candidate.name}</div>
          <div class="vote-info">
            <span class="votes">${candidate.votes} votes</span>
            <span class="percentage">${percentage}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${percentage}%"></div>
          </div>
        </div>`;
    });
    
    html += '</div></div>';
  });
  
  html += '</div>';
  document.getElementById('statisticsContent').innerHTML = html;
}

function renderCharts() {
  const candidates = ['Beatrice Ketuyon', 'Stanley Ndolo', 'James Njenga', 'George Mwaniki', 'Nathaniel Maina', 'Joyce Kamau', 'Collins Mogusu', 'Kelvin Mwendwa'];
  const votes = [70, 30, 45, 55, 48, 52, 66, 34];
  const colors = ['#6366f1', '#8b5cf6', '#06d6a0', '#f59e0b', '#ef4444', '#10b981', '#3b82f6', '#8b5cf6'];

  // Bar Chart
  new Chart(document.getElementById('barChart'), {
    type: 'bar',
    data: {
      labels: candidates,
      datasets: [{
        label: 'Votes',
        data: votes,
        backgroundColor: colors,
        borderRadius: 8,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        title: { display: true, text: 'Vote Distribution' }
      },
      scales: {
        y: { beginAtZero: true }
      }
    }
  });

  // Pie Chart
  new Chart(document.getElementById('pieChart'), {
    type: 'doughnut',
    data: {
      labels: candidates,
      datasets: [{
        data: votes,
        backgroundColor: colors,
        borderWidth: 0,
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'bottom' },
        title: { display: true, text: 'Results Overview' }
      }
    }
  });
}

window.onclick = function(event) {
  const chartsModal = document.getElementById('chartsModal');
  const statsModal = document.getElementById('statisticsModal');
  if (event.target === chartsModal) {
    closeCharts();
  }
  if (event.target === statsModal) {
    closeStatistics();
  }
}
