import {
  Map,
  Calendar,
  LayoutDashboard,
  BookOpen,
  Plus,
  HelpCircle,
  MessageSquare,
  ShoppingBag,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="hidden md:flex flex-col h-screen w-64 fixed left-0 top-0 border-r border-outline bg-surface-container-lowest py-8 gap-2 z-40">
      <div className="px-6 mb-6">
        <h1 className="font-headline text-3xl font-black text-primary tracking-tight">
          Bình Mỹ
        </h1>
      </div>
      <div className="flex-1 overflow-y-auto px-4 space-y-2">
        <Link
          to="/"
          className={`px-4 py-3 flex items-center gap-3 rounded-lg transition-colors ${isActive("/") ? "bg-primary-container text-primary font-bold" : "text-on-surface-variant hover:bg-surface-container"}`}
        >
          <Map className="w-5 h-5" />
          <span className="font-label text-sm">Bản đồ du lịch</span>
        </Link>
        <Link
          to="/planner"
          className={`px-4 py-3 flex items-center gap-3 rounded-lg transition-colors ${isActive("/planner") ? "bg-primary-container text-primary font-bold" : "text-on-surface-variant hover:bg-surface-container"}`}
        >
          <Calendar className="w-5 h-5" />
          <span className="font-label text-sm">Lịch trình Mùa vụ</span>
        </Link>
        <Link
          to="/heritage"
          className={`px-4 py-3 flex items-center gap-3 rounded-lg transition-colors ${isActive("/heritage") ? "bg-primary-container text-primary font-bold" : "text-on-surface-variant hover:bg-surface-container"}`}
        >
          <BookOpen className="w-5 h-5" />
          <span className="font-label text-sm">Địa điểm tham quan</span>
        </Link>
        <Link
          to="/specialties"
          className={`px-4 py-3 flex items-center gap-3 rounded-lg transition-colors ${isActive("/specialties") ? "bg-primary-container text-primary font-bold" : "text-on-surface-variant hover:bg-surface-container"}`}
        >
          <ShoppingBag className="w-5 h-5" />
          <span className="font-label text-sm">Đặc sản địa phương</span>
        </Link>
        <Link
          to="/dashboard"
          className={`px-4 py-3 flex items-center gap-3 rounded-lg transition-colors ${isActive("/dashboard") ? "bg-primary-container text-primary font-bold" : "text-on-surface-variant hover:bg-surface-container"}`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="font-label text-sm">Quy hoạch</span>
        </Link>
      </div>

      <div className="px-4 border-t border-surface-container-high pt-4 space-y-1">
        <button className="w-full text-left text-on-surface-variant px-4 py-2 hover:bg-surface-container rounded-lg flex items-center gap-3 transition-colors">
          <HelpCircle className="w-4 h-4" />{" "}
          <span className="font-label text-sm">Trợ giúp</span>
        </button>
        <button className="w-full text-left text-on-surface-variant px-4 py-2 hover:bg-surface-container rounded-lg flex items-center gap-3 transition-colors">
          <MessageSquare className="w-4 h-4" />{" "}
          <span className="font-label text-sm">Phản hồi</span>
        </button>
      </div>
    </nav>
  );
}
