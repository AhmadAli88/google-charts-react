
import { Chart } from 'react-google-charts';

const PieChartComponent = () => {
  const data = [
    ['Product', 'Sales'],
    ['Product A', 400],
    ['Product B', 300],
    ['Product C', 200],
    ['Product D', 100],
  ];

  const options = {
    title: 'Product Sales Distribution',
    is3D: true,  // 3D view for the pie chart
  };

  return (
    <div>
      <h2>Pie Chart</h2>
      <Chart chartType="PieChart" data={data} options={options} width="100%" height="400px" />
    </div>
  );
};

export default PieChartComponent;
