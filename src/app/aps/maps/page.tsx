"use client";

import MultiSelect, { TOption } from "@/components/multi-select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
// import { Polygon, MapContainer, TileLayer, Tooltip } from "react-leaflet";
import { MAP_CENTER, MAP_OPTIONS, MAP_DATA } from "./constants";
import useMaps from "@/hooks/useMaps";
import { Loader2Icon } from "lucide-react";
import dynamic from "next/dynamic";
const Polygon = dynamic(() =>
  import("react-leaflet").then((comp) => comp.Polygon), {ssr:false}
);
const MapContainer = dynamic(() =>
  import("react-leaflet").then((comp) => comp.MapContainer), {ssr:false}
);
const TileLayer = dynamic(() =>
  import("react-leaflet").then((comp) => comp.TileLayer), {ssr:false}
);
const Tooltip = dynamic(() =>
  import("react-leaflet").then((comp) => comp.Tooltip), {ssr:false}
);

type Props = {};

// Helper function to format coordinates for a single polygon
const formatPolygonCoordinates = (poly: number[][]) => {
  return poly.map((coord) => `[${coord.join(", ")}]`).join(", ");
};

const MapsPage = (props: Props) => {
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [items, setItems] = useState<TOption[]>([]);
  const { mapData, loading, fetchMapData } = useMaps();

  return (
    <div className="relative h-screen w-screen flex flex-col">
      <div className="flex items-end gap-2 px-5 py-4 z-[500]">
        <fieldset>
          <label className="text-xs">Start Date:</label>
          <Input
            type="date"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
          />
        </fieldset>
        <fieldset>
          <label className="text-xs">End Date:</label>
          <Input
            type="date"
            min={startTime}
            disabled={!startTime}
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
          />
        </fieldset>
        <MultiSelect
          label="View"
          options={MAP_OPTIONS}
          selectedOptions={items}
          onSelectChange={setItems}
        />
        <Button
          disabled={!startTime || !endTime || loading || items.length <= 0}
          className="ml-2"
          onClick={() => {
            fetchMapData({
              startTime: startTime,
              endTime: endTime,
            });
          }}
        >
          {loading && <Loader2Icon className="w-4 h-4 animate-spin" />}
          Apply
        </Button>
      </div>
      <MapContainer
        center={MAP_CENTER as any}
        zoom={13}
        scrollWheelZoom={true}
        className="flex-grow"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {items.map(({ value }) => {
          const data = MAP_DATA[value];
          if (!data) return null;

          // Determine if polygon is a multi-polygon or single polygon
          const polygons = Array.isArray(data.polygon[0][0])
            ? data.polygon
            : [data.polygon];

          return polygons.map((poly: number[][], index: number) => {
            const coordinatesStr = formatPolygonCoordinates(poly);

            // Define tooltip content based on type
            let tooltipContent = (
              <div>
                <div>
                  <strong>Type:</strong>{" "}
                  {value.charAt(0).toUpperCase() + value.slice(1)}
                </div>
                <div>
                  <strong>Coordinates:</strong> {coordinatesStr}
                </div>
              </div>
            );

            if (value === "tasks") {
              tooltipContent = (
                <div>
                  <div>
                    <strong>Type:</strong>{" "}
                    {value.charAt(0).toUpperCase() + value.slice(1)}
                  </div>
                  <div>
                    <strong>Coordinates:</strong> {coordinatesStr}
                  </div>
                  <div>
                    <strong>Status:</strong> CREATED
                  </div>
                  <div>
                    <strong>Cloud Cover:</strong>
                  </div>
                  <div>
                    <strong>Slew:</strong>
                  </div>
                </div>
              );
            } else if (value === "strips") {
              tooltipContent = (
                <div>
                  <div>
                    <strong>Type:</strong>{" "}
                    {value.charAt(0).toUpperCase() + value.slice(1)}
                  </div>
                  <div>
                    <strong>Coordinates:</strong> {coordinatesStr}
                  </div>
                  <div>
                    <strong>Status:</strong> CREATED
                  </div>
                </div>
              );
            }
            // For opportunities, keep default: only type and coordinates

            return (
              <Polygon
                key={`${value}-${index}`}
                pathOptions={{ color: data.color }}
                positions={poly as any}
              >
                <Tooltip sticky>{tooltipContent}</Tooltip>
              </Polygon>
            );
          });
        })}
      </MapContainer>
    </div>
  );
};

export default MapsPage;
