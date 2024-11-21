
import { Chart } from 'react-google-charts';

const LineChartComponent = () => {
  const data = [
    ['Year', 'Sales'],
    ['2017', 1000],
    ['2018', 1170],
    ['2019', 660],
    ['2020', 1030],
  ];

  const options = {
    title: 'Sales Over Time',
    curveType: 'function',
    legend: { position: 'bottom' },
    hAxis: { title: 'Year' },
    vAxis: { title: 'Sales' },
  };

  return (
    <div>
      <h2>Line Chart</h2>
      <Chart chartType="LineChart" data={data} options={options} width="100%" height="400px" />
    </div>
  );
};

export default LineChartComponent;
