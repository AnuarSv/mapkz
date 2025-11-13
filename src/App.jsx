import Map from './components/Map';
import WaterLayer from './components/WaterLayer';
import WaterMarkers from './components/WaterMarkers';
import DetailCard from './components/DetailCard';
import TimeSlider from './components/TimeSlider';
import Header from './components/Header';
import { useWaterBody } from './hooks/useWaterBody';
import { useTimeControl } from './hooks/useTimeControl';

function App() {
  const { selectedBody, setSelectedBody, waterData } = useWaterBody();
  const { currentDate, setCurrentDate, isPlaying, setIsPlaying } = useTimeControl();

  const handleSelectBody = (body) => {
    console.log('App received selection:', body);
    setSelectedBody(body);
  };

  return (
    <div className="w-screen h-screen bg-slate-100">
      <Header />
      
      <Map>
        <WaterLayer date={currentDate} />
        <WaterMarkers onSelect={handleSelectBody} />
      </Map>

      <DetailCard
        waterBody={selectedBody}
        waterData={waterData}
        currentDate={currentDate}
        onClose={() => setSelectedBody(null)}
      />

      <TimeSlider
        currentDate={currentDate}
        onDateChange={setCurrentDate}
        isPlaying={isPlaying}
        onPlayToggle={() => setIsPlaying(!isPlaying)}
      />
    </div>
  );
}

export default App;
