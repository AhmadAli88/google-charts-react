import './App.css';
import AreaChartComponent from './components/AreaChartComponent';
import BarChartComponent from './components/BarChartComponent';
import Basic from './components/Basic';
import BubbleChartComponent from './components/BubbleChartComponent';
import ColumnChartComponent from './components/ColumnChartComponent';
import Dashboard from './components/Dashboard';
import DynamicChart from './components/DynamicChart';
import GeoChartComponent from './components/GeoChartComponent';
import LineChartComponent from './components/LineChartComponent';
import PieChartComponent from './components/PieChartComponent';
import ScatterChartComponent from './components/ScatterChartComponent';

function App() {
  return (
    <div>
      <Basic />
      <LineChartComponent />
      <BarChartComponent />
      <ColumnChartComponent />
      <PieChartComponent />
      <ScatterChartComponent />
      <AreaChartComponent />
      <BubbleChartComponent />
      <GeoChartComponent />
      <Dashboard />
      <DynamicChart />
    </div>
  );
}

export default App;
