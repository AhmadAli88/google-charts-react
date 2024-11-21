
import { Chart } from 'react-google-charts';

const BarChartComponent = () => {
  const data = [
    ['Category', 'Amount'],
    ['Category 1', 1000],
    ['Category 2', 800],
    ['Category 3', 1500],
    ['Category 4', 1200],
  ];

  const options = {
    title: 'Category Comparison',
    chartArea: { width: '50%' },
    hAxis: {
      title: 'Amount',
      minValue: 0,
    },
    vAxis: {
      title: 'Category',
    },
  };

  return (
    <div>
      <h2>Bar Chart</h2>
      <Chart chartType="BarChart" data={data} options={options} width="100%" height="400px" />
    </div>
  );
};

export default BarChartComponent;
