import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { Flower2, Sun, CloudDrizzle, Wind, CalendarDays, CheckCircle2, ArrowRight } from 'lucide-react';

const seasons = [
  {
    id: 1,
    name: 'Quý 1',
    title: 'Mùa Du Xuân',
    months: 'Tháng 1 - Tháng 3',
    icon: <Flower2 className="w-8 h-8" />,
    image: 'https://baocantho.com.vn/image/news/2026/20260218/thumbnail/810x478/1771399293.webp',
    description: 'Bình Mỹ đón chào năm mới với nắng trải vàng nhẹ, thời tiết mát mẻ và không khí lễ hội ngập tràn. Đây là thời điểm tuyệt vời nhất để bạn và gia đình thực hiện những chuyến du xuân trọn vẹn, tìm hiểu văn hóa bản địa và check-in bên những cung đường hoa rực rỡ.',
    highlights: [
      'Tham gia Lễ hội Kỳ Yên tại Đình Bình Mỹ cầu bình an',
      'Đạp xe dạo quanh các cung đường hoa xuân sắc màu',
      'Thưởng thức các món mứt, bánh tét truyền thống ngày Tết'
    ]
  },
  {
    id: 2,
    name: 'Quý 2',
    title: 'Mùa Thu Hoạch',
    months: 'Tháng 4 - Tháng 6',
    icon: <Sun className="w-8 h-8" />,
    image: 'https://media-cdn-v2.laodong.vn/storage/newsportal/2021/12/23/987709/4-1-A.jpg',
    description: 'Thời điểm nhộn nhịp và được mong đợi nhất trong năm. Toàn bộ các nhà vườn tại Bình Mỹ bước vào thời vụ thu hoạch măng cụt, chôm chôm, sầu riêng chín rộ. Mang đến trải nghiệm hái trái và thưởng thức tận tay cực kỳ thú vị.',
    highlights: [
      'Mua vé trọn gói thưởng thức trái cây không giới hạn tại vườn',
      'Hóa thân thành người nông dân tự tay thu hoạch quả chín',
      'Thưởng thức đặc sản gỏi gà măng cụt trứ danh Bình Mỹ'
    ]
  },
  {
    id: 3,
    name: 'Quý 3',
    title: 'Mùa Sông Nước',
    months: 'Tháng 7 - Tháng 9',
    icon: <CloudDrizzle className="w-8 h-8" />,
    image: 'https://vcdn1-dulich.vnecdn.net/2021/10/08/12-1633575870-1633576539-1633701767.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=J9QeOkUAeLV_L8v-ncvRYg',
    description: 'Những cơn mưa mát lành làm thảm thực vật ven bờ sông Sài Gòn trở nên xanh mướt và đầy ắp nhựa sống. Thật lãng mạn khi được chèo xuồng len lỏi qua các con rạch nhỏ êm đềm bám quanh những rặng dừa nước râm mát.',
    highlights: [
      'Du ngoạn ngắm sông Sài Gòn bằng xuồng chèo truyền thống',
      'Trải nghiệm câu cá dân dã và tắm mưa điền dã',
      'Thưởng thức các món cá lăng, lươn đồng nướng mọi'
    ]
  },
  {
    id: 4,
    name: 'Quý 4',
    title: 'Mùa Yên Bình',
    months: 'Tháng 10 - Tháng 12',
    icon: <Wind className="w-8 h-8" />,
    image: 'https://cdn.tcdulichtphcm.vn/upload/4-2022/images/2022-11-22/1669083848-thumbnail-width750height563-auto-crop-640x335-watermark.jpg',
    description: 'Gió bấc ùa về mang theo chút se lạnh. Nhịp sống dần chậm lại, yên bình nhường chỗ cho sự chuẩn bị những vụ mùa mới. Rất thích hợp cho những ai muốn tìm một không gian chữa lành, trốn khỏi ồn ào khói bụi phố thị.',
    highlights: [
      'Nghỉ dưỡng cắm trại (glamping) ven sông đón gió lạnh',
      'Tham quan xưởng làm bánh tráng, làng thủ công mỹ nghệ',
      'Ngồi quây quần bên bếp lửa thưởng thức ẩm thực đồng quê'
    ]
  }
];

export default function Planner() {
  const [selectedSeason, setSelectedSeason] = useState(seasons[0]);

  return (
    <div className="flex h-screen bg-surface flex-col md:flex-row overflow-hidden font-body text-on-surface">
      <Sidebar />
      <main className="flex-1 relative md:ml-64 w-full h-full overflow-y-auto">
        <Header />
        <div className="p-8 max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="mb-10">
            <h1 className="font-headline text-4xl md:text-5xl font-black text-on-surface mb-4 tracking-tight">Lịch trình Mùa vụ</h1>
            <p className="font-body text-on-surface-variant text-lg max-w-3xl leading-relaxed">
              Khám phá Bình Mỹ qua lăng kính 4 mùa. Chọn một khoảng thời gian trong năm để xem các hoạt động du lịch, trải nghiệm văn hóa và cảnh sắc thiên nhiên đặc trưng nhất mà vùng đất này mang lại.
            </p>
          </div>

          {/* 4 Quarters Selection Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {seasons.map((season) => {
               const isActive = selectedSeason.id === season.id;
               return (
                 <button
                   key={season.id}
                   onClick={() => setSelectedSeason(season)}
                   className={`flex flex-col text-left p-6 rounded-[20px] transition-all duration-300 border shadow-sm ${
                     isActive
                       ? 'bg-primary text-on-primary border-primary scale-[1.02] shadow-primary/20 shadow-xl ring-4 ring-primary/10'
                       : 'bg-surface-container-lowest text-on-surface border-outline hover:border-primary/50 hover:bg-surface-container hover:shadow-md'
                   }`}
                 >
                   <div className={`mb-4 ${isActive ? 'text-on-primary' : 'text-primary'}`}>
                     {season.icon}
                   </div>
                   <h3 className="font-headline text-2xl font-bold tracking-tight mb-1">{season.name}</h3>
                   <h4 className={`font-headline text-lg font-bold mb-3 ${isActive ? 'text-on-primary/90' : 'text-on-surface-variant'}`}>{season.title}</h4>
                   <div className={`flex items-center gap-2 mt-auto font-label text-sm font-medium ${isActive ? 'text-on-primary/80' : 'text-on-surface-variant'}`}>
                     <CalendarDays className="w-4 h-4" />
                     {season.months}
                   </div>
                 </button>
               );
            })}
          </div>

          {/* Details Section */}
          <div className="bg-surface-container-lowest border border-outline rounded-[24px] overflow-hidden shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-500" key={selectedSeason.id}>
            <div className="flex flex-col lg:flex-row">
              {/* Image Side */}
              <div className="w-full lg:w-5/12 h-64 lg:h-auto relative">
                <img 
                  src={selectedSeason.image} 
                  alt={selectedSeason.title} 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:hidden"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-black/60 hidden lg:block"></div>
                <div className="absolute bottom-6 left-6 lg:hidden text-white">
                  <span className="bg-primary px-3 py-1 text-xs font-bold rounded-full mb-2 inline-block">
                    {selectedSeason.name}
                  </span>
                  <h2 className="font-headline text-3xl font-bold">{selectedSeason.title}</h2>
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-7/12 p-8 md:p-12">
                <div className="hidden lg:block mb-6">
                  <span className="bg-primary-container text-primary border border-primary/20 px-4 py-1.5 font-label text-sm font-bold rounded-full inline-flex items-center gap-2">
                    <CalendarDays className="w-4 h-4" /> {selectedSeason.name} ({selectedSeason.months})
                  </span>
                  <h2 className="font-headline text-4xl font-black text-on-surface mt-4 tracking-tight">{selectedSeason.title}</h2>
                </div>

                <p className="font-body text-lg text-on-surface-variant leading-relaxed mb-8">
                  {selectedSeason.description}
                </p>

                <div className="bg-surface-container rounded-2xl p-6 border border-outline">
                  <h3 className="font-headline text-xl font-bold text-on-surface mb-5">Hoạt động đáng chú ý</h3>
                  <ul className="space-y-4">
                    {selectedSeason.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                        <span className="font-body text-base text-on-surface font-medium leading-relaxed">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10">
                  <button className="bg-primary text-on-primary px-8 py-4 rounded-xl font-headline font-bold text-lg hover:bg-primary/90 flex items-center gap-3 transition-all hover:gap-5 shadow-lg shadow-primary/20">
                    Sắp xếp chuyến đi <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
}
