//In a real-world scenario, you may need to update the chart data dynamically (e.g., via API calls or user interaction)

import { useState } from 'react';
import { Chart } from 'react-google-charts';

const DynamicChart = () => {
  const [data, setData] = useState([
    ['Year', 'Sales'],
    ['2017', 1000],
    ['2018', 1170],
    ['2019', 660],
    ['2020', 1030],
  ]);

  const options = {
    title: 'Dynamic Sales Data',
    hAxis: { title: 'Year' },
    vAxis: { title: 'Sales' },
  };

  const updateData = () => {
    setData([
      ['Year', 'Sales'],
      ['2021', 1200],
      ['2022', 1300],
    ]);
  };

  return (
    <div>
      <button onClick={updateData}>Update Sales Data</button>
      <Chart
        chartType='LineChart'
        data={data}
        options={options}
        width='100%'
        height='400px'
      />
    </div>
  );
};

export default DynamicChart;
