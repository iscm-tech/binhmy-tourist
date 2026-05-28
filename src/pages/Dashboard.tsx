import Sidebar from "../components/Sidebar";
import {
  ChevronRight,
  Train,
  Droplets,
  Volume2,
  AlertTriangle,
} from "lucide-react";

export default function Dashboard() {
  return (
    <div className="flex bg-surface font-body h-screen overflow-hidden text-on-surface">
      <Sidebar />
      <main className="flex-1 flex flex-col lg:flex-row md:ml-64 relative h-full">
        {/* Map Area */}
        <div className="w-full lg:w-[65%] h-1/2 lg:h-full relative bg-surface-container-low overflow-hidden">
          <img
            src="/assets/images/dashboard_bg.jpg"
            alt="Map"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* <div className="absolute inset-0 bg-surface/30 mix-blend-overlay" /> */}

          <div className="absolute top-6 left-6 bg-surface-container-lowest/95 backdrop-blur-xl p-6 rounded-[16px] shadow-sm w-64 border border-outline">
            <h3 className="font-label text-sm font-bold text-on-surface uppercase tracking-wider mb-4">
              Lớp dữ liệu Đang bật
            </h3>

            <label className="flex items-center gap-3 cursor-pointer group mb-3">
              <input type="checkbox" defaultChecked className="hidden" />
              <div className="w-4 h-4 rounded border border-primary bg-primary flex flex-shrink-0 justify-center items-center">
                <svg
                  className="w-3 h-3 text-on-primary pointer-events-none"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <path
                    d="M2.5 7L5.5 10L11.5 4"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    stroke="currentColor"
                  ></path>
                </svg>
              </div>
              <span className="font-body text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">
                Khu dân cư mật độ cao
              </span>
              <div className="w-3 h-3 rounded-full bg-primary ml-auto" />
            </label>

            <label className="flex items-center gap-3 cursor-pointer group mb-3">
              <input type="checkbox" defaultChecked className="hidden" />
              <div className="w-4 h-4 rounded border border-primary bg-primary flex flex-shrink-0 justify-center items-center">
                <svg
                  className="w-3 h-3 text-on-primary pointer-events-none"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <path
                    d="M2.5 7L5.5 10L11.5 4"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    stroke="currentColor"
                  ></path>
                </svg>
              </div>
              <span className="font-body text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">
                Tuyến đi bộ ven sông
              </span>
              <div className="w-3 h-3 rounded-full bg-tertiary ml-auto" />
            </label>

            <label className="flex items-center gap-3 cursor-pointer group mb-4">
              <input type="checkbox" className="hidden" />
              <div className="w-4 h-4 rounded border border-outline bg-surface flex flex-shrink-0 justify-center items-center"></div>
              <span className="font-body text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">
                Cảnh báo Sinh thái
              </span>
              <div className="w-3 h-3 rounded-full bg-error ml-auto" />
            </label>

            <div className="h-px w-full bg-surface-container-highest my-4" />

            <h3 className="font-label text-sm font-bold text-on-surface uppercase tracking-wider mb-3">
              Phân vùng Quy hoạch
            </h3>
            <div className="flex flex-wrap gap-2">
              <button className="bg-surface-container-lowest border border-outline text-on-surface-variant font-label text-xs py-1.5 px-3 rounded-lg hover:bg-surface-container-high transition-colors">
                Di sản
              </button>
              <button className="bg-secondary-container text-on-secondary-container font-label text-xs py-1.5 px-3 rounded-lg">
                Sáng tạo
              </button>
              <button className="bg-surface-container-lowest border border-outline text-on-surface-variant font-label text-xs py-1.5 px-3 rounded-lg hover:bg-surface-container-high transition-colors">
                Nông nghiệp
              </button>
            </div>
          </div>

          {/* Map Pins */}
          <div className="absolute top-[30%] right-[30%] bg-surface-container-lowest text-on-surface px-3 py-1.5 rounded-full shadow-sm flex items-center gap-2 cursor-pointer border border-outline hover:bg-surface-container transition-colors">
            <Volume2 className="w-4 h-4 text-tertiary" />
            <span className="font-label text-xs font-medium">
              Bảo tồn Cảnh quan
            </span>
          </div>
          <div className="absolute bottom-[25%] left-[40%] bg-surface-container-lowest text-on-surface px-3 py-1.5 rounded-full shadow-sm flex items-center gap-2 cursor-pointer border border-outline hover:bg-surface-container transition-colors">
            <AlertTriangle className="w-4 h-4 text-error" />
            <span className="font-label text-xs font-medium">
              Nút thắt Giao thông
            </span>
          </div>
        </div>

        {/* Dashboard Sidebar */}
        <div className="w-full lg:w-[35%] h-1/2 lg:h-full bg-surface-container-lowest overflow-y-auto flex flex-col border-l border-outline z-10 shadow-sm relative">
          <div className="p-8 pb-4">
            <h2 className="font-headline text-3xl font-bold text-on-surface leading-tight mb-2">
              Bảng điều khiển
              <br />
              Quy hoạch & Đầu tư
            </h2>
            <p className="font-body text-base text-on-surface-variant">
              Tổng quan chiến lược cho các dự án phát triển Giai đoạn III.
            </p>
          </div>

          <div className="flex-1 p-8 pt-0 flex flex-col gap-8">
            <section className="bg-surface-container-lowest p-6 rounded-[16px] border border-outline shadow-sm">
              <h3 className="font-label text-sm font-bold text-on-surface uppercase tracking-wider mb-6">
                Phân tích Hạ tầng
              </h3>
              <div className="grid grid-cols-2 gap-6 relative">
                <div>
                  <p className="font-label text-xs text-on-surface-variant mb-1">
                    Hiện trạng
                  </p>
                  <p className="font-headline text-3xl font-bold text-on-surface mb-4">
                    42
                    <span className="font-body text-sm font-normal ml-1 text-on-surface-variant">
                      ha
                    </span>
                  </p>
                  <div className="w-full bg-surface-container-highest h-2 rounded-full mb-2 overflow-hidden">
                    <div className="bg-outline w-[40%] h-full rounded-full" />
                  </div>
                  <p className="font-body text-xs text-on-surface-variant">
                    Diện tích khai thác
                  </p>
                </div>
                <div>
                  <p className="font-label text-xs text-primary mb-1 font-semibold">
                    Quy hoạch mở rộng
                  </p>
                  <p className="font-headline text-3xl font-bold text-primary mb-4">
                    85
                    <span className="font-body text-sm font-normal ml-1 text-primary-fixed-dim">
                      ha
                    </span>
                  </p>
                  <div className="w-full bg-surface-container-highest h-2 rounded-full mb-2 overflow-hidden">
                    <div className="bg-primary w-[85%] h-full rounded-full" />
                  </div>
                  <p className="font-body text-xs text-on-surface-variant">
                    Diện tích dự kiến
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h3 className="font-label text-sm font-bold text-on-surface uppercase tracking-wider mb-4 px-2">
                Khu vực Trọng điểm
              </h3>
              <div className="flex flex-col gap-4">
                <div className="bg-surface-container-lowest p-5 rounded-[12px] border border-outline shadow-sm flex items-start gap-4 group hover:bg-surface-container-high cursor-pointer transition-colors">
                  <div className="bg-primary-container p-3 rounded-lg text-primary shrink-0">
                    <Train className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-headline text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                      Nhà ga Phía Bắc
                    </h4>
                    <p className="font-body text-sm text-on-surface-variant mt-1.5">
                      Tích hợp khu dân cư mật độ cao với giao thông công cộng.
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-outline group-hover:text-primary self-center transition-colors" />
                </div>

                <div className="bg-surface-container-lowest p-5 rounded-[12px] border border-outline shadow-sm flex items-start gap-4 group hover:bg-surface-container-high cursor-pointer transition-colors">
                  <div className="bg-tertiary-container text-tertiary p-3 rounded-lg shrink-0">
                    <Droplets className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-headline text-lg font-bold text-on-surface group-hover:text-tertiary transition-colors">
                      Đường đi bộ Ven sông
                    </h4>
                    <p className="font-body text-sm text-on-surface-variant">
                      Đề xuất khu phố đi bộ giúp tăng cường tiếp cận di sản.
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-outline group-hover:text-tertiary self-center transition-colors" />
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
