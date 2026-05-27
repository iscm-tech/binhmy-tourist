import { ReactElement, useCallback, useEffect, useRef, useState } from "react";
import * as turf from "@turf/turf";

import Sidebar from "../components/Sidebar";
import {
  Search,
  Filter,
  MapPin,
  Navigation,
  Clock,
  Building,
  Leaf,
  Camera,
  Bike,
  MapPinned,
  X,
} from "lucide-react";
import MapComp from "../components/MapComp/Map";
import vietmapgl from "@vietmap/vietmap-gl-js/dist/vietmap-gl";
import createMarkerElement from "../utils/createMarkerElement";

const tours: {
  id: number;
  name: ReactElement | string;
  description: string;
  icon: ReactElement;
  duration: string;
  points: {
    name: string;
    time: string;
    lnglat: vietmapgl.LngLatLike;
    desc: string;
  }[];
}[] = [
  {
    id: 1,
    name: <p>Tuyến vườn trái cây - sinh thái</p>,
    description: "Tham quan vườn - hái trái - trải nghiệm nông nghiệp",
    icon: <Leaf className="w-5 h-5" />,
    duration: "4 Giờ",
    points: [
      {
        name: "Điểm bắt đầu",
        time: "10:00",
        lnglat: [106.595029, 11.011642],
        desc: "",
      },
      {
        name: "Điểm check-in, sân khấu sự kiện",
        time: "10:00",
        lnglat: [106.596131, 11.012911],
        desc: "",
      },
      {
        name: "Điểm check-in",
        time: "10:00",
        lnglat: [106.597857, 11.014585],
        desc: "",
      },
      {
        name: "Điểm check-in",
        time: "10:00",
        lnglat: [106.599271, 11.013446],
        desc: "",
      },
      {
        name: "Vườn trái cây chủ lực",
        time: "11:30",
        lnglat: [106.597372, 11.011973],
        desc: "Tham quan & tự tay hái trái cây chín mọng tại vườn.",
      },
      {
        name: "Khu nghỉ dưỡng sinh thái",
        time: "11:30",
        lnglat: [106.598787, 11.010337],
        desc: "Thưởng thức bữa trưa với các món ăn miệt vườn đặc trưng.",
      },
      {
        name: "Điểm check-in",
        time: "11:30",
        lnglat: [106.599622, 11.010699],
        desc: "Thưởng thức bữa trưa với các món ăn miệt vườn đặc trưng.",
      },
      {
        name: "Điểm check-in",
        time: "11:30",
        lnglat: [106.600986, 11.01287],
        desc: "Thưởng thức bữa trưa với các món ăn miệt vườn đặc trưng.",
      },
    ],
  },
  {
    id: 2,
    name: "Tuyến đường làng - kênh rạch",
    description: "Đi bộ, xe đạp - không gian cảnh quan",
    icon: <Bike className="w-5 h-5" />,
    duration: "3 Giờ",
    points: [
      {
        name: "Bến thuyền - Điểm ngắm sông",
        time: "14:00",
        lnglat: [106.604468, 11.011863],
        desc: "",
      },
      {
        name: "Điểm check-in",
        time: "11:30",
        lnglat: [106.602507, 11.011766],
        desc: "Thưởng thức bữa trưa với các món ăn miệt vườn đặc trưng.",
      },
      {
        name: "Điểm check-in",
        time: "11:30",
        lnglat: [106.601858, 11.010333],
        desc: "Thưởng thức bữa trưa với các món ăn miệt vườn đặc trưng.",
      },
      {
        name: "Quảng trường - Chợ nông sản",
        time: "15:30",
        lnglat: [106.602981, 11.008475],
        desc: "",
      },
      {
        name: "Làng nghề",
        time: "16:30",
        lnglat: [106.599734, 11.008609],
        desc: "Trải nghiệm thủ công",
      },
      {
        name: "Điểm check-in",
        time: "11:30",
        lnglat: [106.598714, 11.00768],
        desc: "Thưởng thức bữa trưa với các món ăn miệt vườn đặc trưng.",
      },
      {
        name: "Cổng đón - Bãi xe",
        time: "16:30",
        lnglat: [106.60135, 11.006263],
        desc: "",
      },
    ],
  },
  {
    id: 3,
    name: "Tuyến trải nghiệm cộng đồng",
    description: "Ẩm thực- làng nghề - văn hóa địa phương.",
    icon: <Camera className="w-5 h-5" />,
    duration: "5 Giờ",
    points: [
      {
        name: "Điểm check-in",
        time: "06:00",
        lnglat: [106.593993, 11.011188],
        desc: "Đón nhận ánh bình minh và chụp ảnh sương mai xuyên lá.",
      },
      {
        name: "Điểm check-in",
        time: "06:00",
        lnglat: [106.596329, 11.012354],
        desc: "Đón nhận ánh bình minh và chụp ảnh sương mai xuyên lá.",
      },
      {
        name: "Điểm check-in",
        time: "06:00",
        lnglat: [106.598513, 11.011168],
        desc: "Đón nhận ánh bình minh và chụp ảnh sương mai xuyên lá.",
      },
      {
        name: "Điểm check-in",
        time: "06:00",
        lnglat: [106.601057, 11.012841],
        desc: "Đón nhận ánh bình minh và chụp ảnh sương mai xuyên lá.",
      },
      {
        name: "Điểm check-in",
        time: "06:00",
        lnglat: [106.600164, 11.011132],
        desc: "Đón nhận ánh bình minh và chụp ảnh sương mai xuyên lá.",
      },
      {
        name: "Điểm check-in",
        time: "06:00",
        lnglat: [106.600498, 11.010105],
        desc: "Đón nhận ánh bình minh và chụp ảnh sương mai xuyên lá.",
      },
      {
        name: "Điểm check-in",
        time: "06:00",
        lnglat: [106.599027, 11.007431],
        desc: "Đón nhận ánh bình minh và chụp ảnh sương mai xuyên lá.",
      },
    ],
  },
];

const markerHeight = 50,
  markerRadius = 10,
  linearOffset = 25;
const popupOffsets = {
  top: [0, 0],
  "top-left": [0, 0],
  "top-right": [0, 0],
  bottom: [0, -markerHeight],
  "bottom-left": [
    linearOffset,
    (markerHeight - markerRadius + linearOffset) * -1,
  ],
  "bottom-right": [
    -linearOffset,
    (markerHeight - markerRadius + linearOffset) * -1,
  ],
  left: [markerRadius, (markerHeight - markerRadius) * -1],
  right: [-markerRadius, (markerHeight - markerRadius) * -1],
};

export default function MapBase() {
  const mapRef = useRef<vietmapgl.Map>(null);
  const currentCheckinPoints = useRef<vietmapgl.Marker[]>([]);

  const [selectedTour, setSelectedTour] = useState(tours[0]);
  const [isMapReady, setIsMapReady] = useState(false);

  const renderCheckinPoints = useCallback(
    (map: vietmapgl.Map) => {
      // Clean up previous markers
      currentCheckinPoints.current.forEach((marker) => marker.remove());

      selectedTour.points.forEach((point, idx) => {
        // Generate Checkpoints
        let marker = new vietmapgl.Marker({
          element: createMarkerElement(
            `
            <div class="absolute -inset-3 bg-primary/20 rounded-full blur-md group-hover:bg-primary/40 transition-all duration-300"></div>
                <div class="relative flex items-center justify-center w-8 h-8 bg-surface rounded-full border-[3px] border-primary shadow-lg transition-transform group-hover:scale-110">
                <span class="font-headline font-bold text-primary text-sm">
                    ${idx + 1}
                </span>

                <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 bg-surface-container-lowest p-4 rounded-xl shadow-xl min-w-50 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none border border-outline translate-y-2 group-hover:translate-y-0 z-30">
                  <div class="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-surface-container-lowest border-r border-b border-outline rotate-45"></div>
                    <div class="relative z-10">
                      <p class="font-headline font-bold text-base text-on-surface">
                        ${point.name}
                      </p>
                    <div class="flex items-center gap-1 mt-1 mb-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#dc2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock-icon lucide-clock"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                      <p class="font-body text-xs text-primary font-bold">
                        ${point.time}
                      </p>
                    </div>
                    <p class="font-body text-xs text-on-surface-variant font-medium leading-relaxed">
                      ${point.desc}
                    </p>
                  </div>
                </div>
            </div>
            `,
            {
              rootCls: "group cursor-pointer",
            },
          ),
        })
          .setLngLat(point.lnglat)
          .addTo(map);

        currentCheckinPoints.current.push(marker);
      });
    },
    [selectedTour],
  );

  const renderTourLine = useCallback(
    (map: vietmapgl.Map) => {
      // Clean up previous data & components
      if (map.getSource("route")) {
        map.removeLayer("line-animation");
        map.removeSource("route");
      }

      const lineGeoJson = selectedTour.points.map(
        (point) => point.lnglat as [number, number],
      );

      const bboxx = turf.bbox(turf.lineString(lineGeoJson));

      fitBounds(map, [bboxx[0], bboxx[1]], [bboxx[2], bboxx[3]]);

      const geojson: vietmapgl.GeoJSONSourceSpecification = {
        type: "FeatureCollection",
        features: [
          {
            type: "Feature",
            geometry: {
              type: "LineString",
              coordinates: lineGeoJson,
            },
          },
        ],
      };

      map.addSource("route", {
        type: "geojson",
        data: geojson,
      });

      map.addLayer({
        id: "line-animation",
        type: "line",
        source: "route",
        layout: {
          "line-cap": "round",
          "line-join": "round",
        },
        paint: {
          "line-color": "#dc2626",
          "line-width": 3,
          "line-opacity": 0.8,
          "line-dasharray": [6, 6],
        },
      });

      const duration = 3000;
      let animation; // to store and cancel the animation
      let startTime = 0;

      // animated in a circle as a sine wave along the map.
      function animateLine(timestamp: number) {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;

        const progress = Math.min(elapsed / duration, 1);

        const segmentCount = lineGeoJson.length - 1;

        const rawSegmentIndex = progress * segmentCount;
        const segmentIndex = Math.floor(rawSegmentIndex);

        const segmentProgress = rawSegmentIndex - segmentIndex;
        const coordinates: [number, number][] = [];

        for (let i = 0; i <= segmentIndex; i++) {
          coordinates.push(lineGeoJson[i]);
        }

        if (segmentIndex < segmentCount) {
          const start = lineGeoJson[segmentIndex];
          const end = lineGeoJson[segmentIndex + 1];

          const lng = start[0] + (end[0] - start[0]) * segmentProgress;
          const lat = start[1] + (end[1] - start[1]) * segmentProgress;

          coordinates.push([lng, lat]);
        }

        geojson.features[0].geometry.coordinates = coordinates;

        // then update the map
        const source = map.getSource("route") as vietmapgl.GeoJSONSource;
        if (source !== undefined) {
          source.setData(geojson);
        }

        // Request the next frame of the animation.
        if (progress < 1) {
          animation = requestAnimationFrame(animateLine);
        }
      }

      animation = requestAnimationFrame(animateLine);
    },
    [selectedTour],
  );

  const fitBounds = (
    map: vietmapgl.Map,
    sw: [number, number] | vietmapgl.LngLatLike,
    ne: [number, number] | vietmapgl.LngLatLike,
  ) => {
    const isMobile = window.innerWidth < 800;

    const bound = new vietmapgl.LngLatBounds(sw, ne);

    map.fitBounds(bound, {
      padding: isMobile
        ? { top: 50, bottom: 50, left: 20, right: 20 }
        : { top: 200, bottom: 550, left: 150, right: 150 },
    });
  };

  useEffect(() => {
    mapRef.current &&
      fitBounds(
        mapRef.current,
        new vietmapgl.LngLat(106.591432, 11.012972),
        new vietmapgl.LngLat(106.605236, 11.011751),
      );
  }, []);

  useEffect(() => {
    if (mapRef.current && isMapReady) {
      renderCheckinPoints(mapRef.current);
      renderTourLine(mapRef.current);
    }
  }, [selectedTour, isMapReady]);

  const [showTourList, setShowTourList] = useState(false);

  return (
    <div className="flex bg-surface font-body h-screen w-screen overflow-hidden text-on-surface">
      <Sidebar />
      <main className="md:ml-64 flex-1 relative w-full h-full text-on-surface">
        {/* Map Background Wrapper */}
        <div className="absolute inset-0 z-0">
          <MapComp
            ref={mapRef}
            onReady={() => {
              setIsMapReady(true);
            }}
          />
        </div>

        {/* Top Header Search */}
        <header className="absolute top-0 left-0 w-full z-30 p-6 flex justify-end pointer-events-none">
          <div className="pointer-events-auto flex items-center gap-4 bg-surface-container-lowest/90 backdrop-blur-xl rounded-full p-2 w-full max-w-md shadow-sm border border-outline">
            <Search className="w-5 h-5 text-on-surface-variant pl-2 shrink-0" />
            <input
              type="text"
              placeholder="Tìm kiếm địa điểm, dữ liệu..."
              className="bg-transparent border-none focus:ring-0 text-sm font-body text-on-surface flex-1 outline-none placeholder:text-on-surface-variant/60"
            />
            <button className="flex items-center gap-2 bg-surface-container-lowest text-on-surface-variant px-4 py-2 rounded-full text-sm font-medium hover:bg-surface-container transition-colors shrink-0 whitespace-nowrap border border-outline">
              <Filter className="w-4 h-4" /> Lọc Tour
            </button>
          </div>
        </header>

        {/* Tour Selection Panel */}

        <div
          className="fixed top-36  left-2 lg:left-66 rounded-full border border-[#E4E4E9] bg-white p-3 cursor-pointer"
          onClick={() => setShowTourList((prev) => !prev)}
        >
          {!showTourList ? (
            <MapPinned className="w-5 h-5" />
          ) : (
            <X className="w-5 h-5" />
          )}
        </div>

        <aside
          className={`${showTourList ? "translate-x-0" : "-translate-x-[150%]"} transition-transform absolute left-15 top-[100px] z-20 pointer-events-auto w-[340px] flex flex-col gap-4 max-h-[calc(100vh-300px)] overflow-y-auto pr-2 pb-4 scrollbar-hide`}
        >
          {tours.map((tour) => (
            <div
              key={tour.id}
              onClick={() => {
                const isMobile = window.innerWidth < 800;

                setSelectedTour(tour);
                isMobile && setShowTourList(false);
              }}
              className={`bg-surface-container-lowest/95 backdrop-blur-2xl rounded-[16px] p-5 shadow-sm border cursor-pointer transition-all duration-200 hover:-translate-y-1 ${selectedTour.id === tour.id ? "border-primary ring-2 ring-primary/20 shadow-primary/10 shadow-lg" : "border-outline hover:border-outline-variant hover:shadow-md"}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`p-2.5 rounded-lg transition-colors ${selectedTour.id === tour.id ? "bg-primary text-on-primary shadow-sm" : "bg-surface-container-highest text-on-surface-variant"}`}
                >
                  {tour.icon}
                </div>
                <h3
                  className={`font-headline text-lg font-bold transition-colors ${selectedTour.id === tour.id ? "text-primary" : "text-on-surface"}`}
                >
                  {tour.name}
                </h3>
              </div>
              <p className="font-body text-sm text-on-surface-variant line-clamp-2 mb-4 leading-relaxed">
                {tour.description}
              </p>
              <div className="flex items-center gap-4 text-xs font-label font-medium text-on-surface-variant border-t border-outline pt-3">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> {tour.duration}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> {tour.points.length} Điểm
                  đến
                </span>
              </div>
            </div>
          ))}
        </aside>

        {/* Bottom Panel (Lịch trình tour) */}
        <div className="absolute bottom-2 lg:bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-4xl z-30 pointer-events-auto overflow-hidden">
          <div className="bg-surface-container-lowest/95 backdrop-blur-2xl rounded-[20px] p-3 lg:p-6 shadow-lg border border-outline flex flex-col gap-5 transition-all duration-300">
            <div className="flex items-center gap-3 mb-2 px-2">
              <div className="bg-primary-container p-2 rounded-full">
                <Navigation className="w-5 h-5 text-primary" />
              </div>
              <h4 className="font-headline text-base lg:text-xl font-bold text-on-surface">
                Hành trình:{" "}
                <span className="text-primary">{selectedTour.name}</span>
              </h4>
            </div>

            <div className="relative px-2 overflow-x-auto">
              {/* Background connection line */}
              <div
                className="absolute top-3 lg:top-5 left-8 right-8 h-1 bg-surface-container-highest rounded-full"
                style={{ width: `${selectedTour.points.length * 150}px` }}
              >
                <div className="h-full w-full bg-primary/20"></div>
              </div>

              <div className="flex items-start justify-between">
                {selectedTour.points.map((point, idx) => (
                  <div
                    key={idx}
                    className="w-[150px] shrink-0 relative group cursor-pointer"
                  >
                    <div className="flex flex-col">
                      <div className="w-7 h-7 lg:w-10 lg:h-10 rounded-full bg-surface-container-lowest group-hover:bg-primary text-on-surface group-hover:text-on-primary font-bold flex items-center justify-center border-2 border-outline group-hover:border-primary z-10 shadow-sm transition-colors duration-300 relative mx-auto">
                        {idx + 1}
                      </div>
                      <div className="mt-4 text-center px-2">
                        <p className="font-label text-sm text-primary font-bold mb-1">
                          {point.time}
                        </p>
                        <p className="font-headline text-sm font-bold text-on-surface mb-2 lg:line-clamp-1 group-hover:text-primary transition-colors">
                          {point.name}
                        </p>
                        <p className="hidden! lg:block! font-body text-xs text-on-surface-variant line-clamp-2 md:line-clamp-none">
                          {point.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
