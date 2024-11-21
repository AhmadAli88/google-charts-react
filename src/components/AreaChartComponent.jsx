
import { Chart } from 'react-google-charts';

const AreaChartComponent = () => {
  const data = [
    ['Year', 'Sales'],
    ['2017', 1000],
    ['2018', 1170],
    ['2019', 660],
    ['2020', 1030],
  ];

  const options = {
    title: 'Sales Over Time (Area Chart)',
    isStacked: true,
    hAxis: { title: 'Year' },
    vAxis: { title: 'Sales' },
  };

  return (
    <div>
      <h2>Area Chart</h2>
      <Chart chartType="AreaChart" data={data} options={options} width="100%" height="400px" />
    </div>
  );
};

export default AreaChartComponent;
