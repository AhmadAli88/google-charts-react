
import { Chart } from 'react-google-charts';

const Basic = () => {
  const data = [
    ['Year', 'Sales'],
    ['2017', 1000],
    ['2018', 1170],
    ['2019', 660],
    ['2020', 1030],
  ];

  const options = {
    title: 'Company Sales Over the Years',
    hAxis: { title: 'Year' },
    vAxis: { title: 'Sales' },
  };

  return (
    <div>
      <h1>Sales Data</h1>
      <Chart chartType="LineChart" data={data} options={options} width="100%" height="400px" />
    </div>
  );
};

export default Basic;
