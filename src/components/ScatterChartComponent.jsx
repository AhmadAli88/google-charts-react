
import { Chart } from 'react-google-charts';

const ScatterChartComponent = () => {
  const data = [
    ['Age', 'Height'],
    [8,  15],
    [4,  9],
    [11, 16],
    [12, 17],
    [7,  14],
    [5,  10],
  ];

  const options = {
    title: 'Height vs Age',
    hAxis: { title: 'Age' },
    vAxis: { title: 'Height (inches)' },
    legend: 'none',
  };

  return (
    <div>
      <h2>Scatter Chart</h2>
      <Chart chartType="ScatterChart" data={data} options={options} width="100%" height="400px" />
    </div>
  );
};

export default ScatterChartComponent;
