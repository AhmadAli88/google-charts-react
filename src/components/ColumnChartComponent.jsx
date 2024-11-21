
import { Chart } from 'react-google-charts';

const ColumnChartComponent = () => {
  const data = [
    ['Month', '2019', '2020'],
    ['January', 400, 460],
    ['February', 460, 1120],
    ['March', 1120, 540],
    ['April', 540, 800],
  ];

  const options = {
    title: 'Monthly Sales Comparison',
    hAxis: { title: 'Month' },
    vAxis: { title: 'Sales' },
    isStacked: true,
  };

  return (
    <div>
      <h2>Column Chart</h2>
      <Chart chartType="ColumnChart" data={data} options={options} width="100%" height="400px" />
    </div>
  );
};

export default ColumnChartComponent;
