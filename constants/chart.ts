export const chartHtml = `
<html>
  <head>
    <style>
      body {
        margin: 0;
        background-color: transparent;
      }
      canvas {
        background-color: transparent !important;
      }
    </style>
  </head>
  <body>
    <canvas id="myChart"></canvas>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script>
      const ctx = document.getElementById('myChart').getContext('2d');

      // Generate 13 labels
      const labels = Array.from({ length: 13 }, (_, i) => i + 1);

      // Generate smooth curve-like data
      const data = labels.map(i => 
        Math.round(15 + 5 * Math.sin(i / 7) + Math.random() * 2)
      );

      // Find the middle point index
      const middleIndex = Math.floor(labels.length / 2);

      new Chart(ctx, {
        type: 'line',
        data: {
          labels,
          datasets: [{
            label: 'Sales',
            data,
            borderColor: '#FAFF00',
            borderWidth: 2,
            fill: false,
            pointRadius: labels.map((_, i) => i === middleIndex ? 26 : 0), // highlight middle point
            pointBackgroundColor: labels.map((_, i) => i === middleIndex ? '#FAFF00' : 'transparent'),
            pointHoverRadius: 6,
            tension: 0.4 // makes the line curved smoothly
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: false },
            tooltip: {
              enabled: true, // show tooltip
              intersect: false,
              mode: 'nearest',
              callbacks: {
                label: function(context) {
                  return 'Value: ' + context.formattedValue;
                }
              }
            }
          },
          interaction: {
            mode: 'nearest',
            axis: 'x',
            intersect: false
          },
          scales: {
            x: { display: false },
            y: { display: false }
          }
        }
      });
    </script>
  </body>
</html>
`;


export const chartHtml_ = `
<html>
  <head>
    <style>
      body {
        margin: 0;
        background-color: transparent;
      }
      canvas {
        background-color: transparent !important;
      }
    </style>
  </head>
  <body>
    <canvas id="myChart"></canvas>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script>
      const ctx = document.getElementById('myChart').getContext('2d');

      // Generate 11 labels
      const labels = Array.from({ length: 11 }, (_, i) => i + 1);

      // Generate smooth curve-like data
      const data = labels.map(i => 
        Math.round(15 + 5 * Math.sin(i / 7) + Math.random() * 2)
      );

      // Find the middle point index
      const middleIndex = Math.floor(labels.length / 2);

      new Chart(ctx, {
        type: 'line',
        data: {
          labels,
          datasets: [{
            label: 'Sales',
            data,
            borderColor: '#53cc1f',
            borderWidth: 2,
            fill: false,
            pointRadius: labels.map((_, i) => i === middleIndex ? 26 : 0), // highlight middle point
            pointBackgroundColor: labels.map((_, i) => i === middleIndex ? '#53cc1f' : 'transparent'),
            pointHoverRadius: 6,
            tension: 0.4 // smooth curve
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: false },
            tooltip: {
              enabled: true,
              intersect: false,
              mode: 'nearest',
              callbacks: {
                label: function(context) {
                  return 'Value: ' + context.formattedValue;
                }
              }
            }
          },
          interaction: {
            mode: 'nearest',
            axis: 'x',
            intersect: false
          },
          scales: {
            x: { display: false },
            y: { 
              display: false,
              reverse: true // <-- FLIP chart vertically
            }
          }
        }
      });
    </script>
  </body>
</html>
`;

