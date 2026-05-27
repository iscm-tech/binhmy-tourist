import { RefObject, useEffect, useRef } from "react";
import vietmapgl from "@vietmap/vietmap-gl-js/dist/vietmap-gl";
import "@vietmap/vietmap-gl-js/dist/vietmap-gl.css";

export default function MapComp({
  ref,
  onReady,
}: {
  ref: RefObject<vietmapgl.Map | null>;
  onReady?: (map: vietmapgl.Map) => void;
}) {
  // const mapRef = useRef<vietmapgl.Map>(null);

  useEffect(() => {
    const map = new vietmapgl.Map({
      container: "map",
      style:
        "https://maps.vietmap.vn/maps/styles/tm/style.json?apikey=b3bb9054fbd24810f0645bc1e37a09e9e23e34547caf9c40", // Thay YOUR_API_KEY bằng API key của bạn
      center: [106.599296, 11.012365], // Tọa độ mặc định (ví dụ: TP.HCM)
      zoom: 12,
    });
    map.addControl(new vietmapgl.NavigationControl(), "bottom-right");

    map.on("load", (e) => {
      onReady?.(e.target);
    });

    ref.current = map;

    // Clean up
    return () => map.remove();
  }, []);

  return <div id="map" style={{ width: "100%", height: "100%" }} />;
}
