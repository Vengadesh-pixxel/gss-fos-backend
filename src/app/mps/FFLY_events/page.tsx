import SatelliteSection from "./events-page-content";
import CommonClocksAndRefresh from "./header";

const EventsPageContent = () => {
  const SATELLITES = ["FFLY01", "FFLY02", "FFLY03"];

  return (
    <div className="w-screen h-screen overflow-hidden flex flex-col p-4 gap-4 bg-gray-50">
      <CommonClocksAndRefresh />

      <div className="flex justify-around gap-4">
        {SATELLITES.map((sat) => (
          <div
            key={sat}
            className="w-1/3 bg-white p-3 rounded shadow-md border"
          >
            <SatelliteSection sat={sat} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventsPageContent;
