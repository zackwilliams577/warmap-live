import { useWarNews } from './hooks/useWarNews';
import TopBar from './components/TopBar';
import Sidebar from './components/Sidebar';
import WarMap from './components/WarMap';
import Ticker from './components/Ticker';
import ErrorBanner from './components/ErrorBanner';
import './App.css';

export default function App() {
  const {
    regionIdx, setRegionIdx,
    events, visible, pending, applyPending,
    selectedId, selectEvent,
    filter, setFilter,
    search, setSearch,
    loading, error, countdown,
    flyTo, flyZoom,
  } = useWarNews();

  return (
    <div className="app">
      <TopBar
        regionIdx={regionIdx}
        setRegionIdx={setRegionIdx}
        countdown={countdown}
        loading={loading}
      />

      <div className="main">
        <Sidebar
          visible={visible}
          pending={pending}
          applyPending={applyPending}
          selectedId={selectedId}
          onSelect={(id) => selectEvent(id, false)}
          filter={filter}
          setFilter={setFilter}
          search={search}
          setSearch={setSearch}
          loading={loading}
        />

        <div className="map-wrap">
          {error && (
            <ErrorBanner
              error={error}
              onRetry={() => window.location.reload()}
            />
          )}
          <WarMap
            visible={visible}
            selectedId={selectedId}
            onPinClick={(id) => selectEvent(id, true)}
            flyTo={flyTo}
            flyZoom={flyZoom}
          />
        </div>
      </div>

      <Ticker events={events} />
    </div>
  );
}
