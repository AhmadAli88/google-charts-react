
import { Chart } from 'react-google-charts';

const BubbleChartComponent = () => {
  const data = [
    ['ID', 'X', 'Y', 'Size'],
    ['1', 80, 167, 120],
    ['2', 79, 136, 100],
    ['3', 78, 184, 50],
    ['4', 72, 278, 130],
  ];

  const options = {
    title: 'Bubble Chart Example',
    hAxis: { title: 'X Value' },
    vAxis: { title: 'Y Value' },
    sizeAxis: { minSize: 10, maxSize: 100 },
  };

  return (
    <div>
      <h2>Bubble Chart</h2>
      <Chart chartType="BubbleChart" data={data} options={options} width="100%" height="400px" />
    </div>
  );
};

export default BubbleChartComponent;
