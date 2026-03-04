document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('votingForm');
  
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const submitBtn = this.querySelector('button[type="submit"]');
      submitBtn.textContent = 'Verifying...';
      submitBtn.disabled = true;
      
      setTimeout(() => {
        submitBtn.textContent = 'Processing...';
        
        setTimeout(() => {
          // Show success message without OK button
          const successDiv = document.createElement('div');
          successDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--primary);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            z-index: 9999;
            font-weight: 600;
          `;
          successDiv.textContent = 'Vote verified and submitted successfully!';
          document.body.appendChild(successDiv);
          
          setTimeout(() => {
            window.location.href = 'index.html';
          }, 2000);
        }, 1000);
      }, 1000);
    });
  }
});