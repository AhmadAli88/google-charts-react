//n this example, we'll combine a pie chart for market share and a line chart for sales performance.
import { Chart } from 'react-google-charts';

const Dashboard = () => {
  const pieData = [
    ['Market', 'Share'],
    ['Product A', 40],
    ['Product B', 30],
    ['Product C', 20],
    ['Product D', 10],
  ];

  const pieOptions = {
    title: 'Market Share Distribution',
    is3D: true,
    slices: { 0: { offset: 0.1 }, 1: { offset: 0.1 } },
  };

  const lineData = [
    ['Year', 'Sales'],
    ['2017', 200],
    ['2018', 400],
    ['2019', 350],
    ['2020', 450],
  ];

  const lineOptions = {
    title: 'Yearly Sales Performance',
    curveType: 'function',
    legend: { position: 'bottom' },
    hAxis: { title: 'Year' },
    vAxis: { title: 'Sales ($)' },
  };

  return (
    <div>
      <h1>Sales Dashboard</h1>
      
      <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '20px' }}>
        <div style={{ width: '45%' }}>
          <Chart chartType="PieChart" data={pieData} options={pieOptions} width="100%" height="400px" />
        </div>
        
        <div style={{ width: '45%' }}>
          <Chart chartType="LineChart" data={lineData} options={lineOptions} width="100%" height="400px" />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
