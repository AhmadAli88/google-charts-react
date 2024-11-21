
import { Chart } from 'react-google-charts';

const GeoChartComponent = () => {
  const data = [
    ['Country', 'Population'],
    ['USA', 337000000],
    ['India', 1393409038],
    ['China', 1444216107],
    ['Brazil', 211050000],
  ];

  const options = {
    title: 'Population by Country',
    colorAxis: { colors: ['#e5e5e5', '#e60000'] },
  };

  return (
    <div>
      <h2>Geo Chart</h2>
      <Chart chartType="GeoChart" data={data} options={options} width="100%" height="400px" />
    </div>
  );
};

export default GeoChartComponent;
