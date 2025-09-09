const ctx = document.getElementById('ticketChart').getContext('2d');
new Chart(ctx, {
  type: 'bar',
  data: {
    labels: [
      'Cheshire Phoenix (£17) At The Door',
      'Surrey 89ers (£17)',
      'Manchester Giants (£18)',
      'Cheshire Phoenix (£18.18) Online',
      'Bristol Flyers (£18.75)',
      'Sheffield Shark (£20)',
      'Leicester Riders (£20)',
      'Newcastle Eagles (£20) End View',
      'Bristol Flyers (£20.25)',
      'Caledonia Gladiators (£22) Gold Ticket',
      'Newcastle Eagles (£23.50) Side View',
      'Caledonia Gladiators (£24) Platinum Ticket',
      'London Lions (~£27.50)'
    ],
    datasets: [{ 
      label: 'Ticket Price (£)',
      data: [17, 17, 18, 18.18, 18.75, 20, 20, 20, 20.25, 22, 23.5, 24, 27.5],
      backgroundColor: 'rgba(54, 162, 235, 0.7)',
      borderColor: 'rgba(54, 162, 235, 1)',
      borderWidth: 1
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: false,
        title: {
          display: true,
          text: 'Price (£)'
        }
      },
      x: {
        ticks: {
          maxRotation: 90,
          minRotation: 45
        }
      }
    }
  }
});