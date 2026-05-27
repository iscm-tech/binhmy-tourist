import { useState } from 'react';
import { ArrowLeft, Play, Building, ShieldCheck, MapPin, Camera, MessageCircle, Heart, CheckCircle2, ChevronDown, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

type Role = 'all' | 'government' | 'zone' | 'tourist';

interface Location {
  id: string;
  name: string;
  type: string;
  description: string;
  image: string;
  address: string;
  manager: string;
  phone: string;
  audioTitle: string;
}

interface Post {
  id: string;
  locationId: string;
  author: string;
  role: Role;
  avatar: string;
  verified?: boolean;
  time: string;
  content: string;
  images?: string[];
  likes: number;
  comments: number;
}

const MOCK_LOCATIONS: Location[] = [
  {
    id: 'dinh-binh-my',
    name: 'Đình Bình Mỹ',
    type: 'Di tích Lịch sử - Văn hóa',
    description: 'Nơi kết nối các giá trị lịch sử và cộng đồng. Chính quyền, đơn vị du lịch và du khách cùng nhau giao lưu, lưu giữ ký ức và phát triển văn hóa địa phương.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/%C4%90%C3%ACnh_B%C3%ACnh_M%E1%BB%B9.jpg/1280px-%C4%90%C3%ACnh_B%C3%ACnh_M%E1%BB%B9.jpg',
    address: 'Tỉnh lộ 9, xã Bình Mỹ, huyện Củ Chi, TP.HCM',
    manager: 'Ban Quản lý Di tích Củ Chi',
    phone: '1900 6868',
    audioTitle: 'Huyền thoại Lập làng Bình Mỹ'
  },
  {
    id: 'vuon-trung-an',
    name: 'Vườn Trái Cây Trung An',
    type: 'Không gian Sinh thái & Nông nghiệp',
    description: 'Khu miệt vườn trù phú ven sông, lưu giữ phương thức canh tác truyền thống. Điểm hẹn kết nối nhà vườn, thương lái và du khách đam mê du lịch sinh thái.',
    image: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80',
    address: 'Xã Trung An, huyện Củ Chi, TP.HCM',
    manager: 'HTX Nông nghiệp Sinh thái Trung An',
    phone: '0901 234 567',
    audioTitle: 'Nghe kể chuyện Nghề Vườn'
  }
];

const MOCK_POSTS: Post[] = [
  // Posts for Đình Bình Mỹ
  {
    id: '1',
    locationId: 'dinh-binh-my',
    author: 'UBND & Ban Quản lý Di tích',
    role: 'government',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=150',
    verified: true,
    time: '2 giờ trước',
    content: 'Kế hoạch bảo tồn và Lễ hội Kỳ Yên: Từ ngày 15-17 tháng Mười Âm lịch tới, chính quyền địa phương phối hợp cùng các khu du lịch trên địa bàn tổ chức tuần lễ Văn hóa - Ẩm thực. Xin lưu ý các tuyến đường thủy nội địa sẽ có phân luồng. Kính mời bà con và du khách đến tham gia.',
    likes: 245,
    comments: 32
  },
  {
    id: '2',
    locationId: 'dinh-binh-my',
    author: 'KDL Sinh thái Bình Mỹ',
    role: 'zone',
    avatar: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=150',
    verified: true,
    time: '5 giờ trước',
    content: 'Hưởng ứng nỗ lực của Ban Quản lý, khu du lịch chúng tôi sẽ mở bến neo đỗ thuyền miễn phí cho du khách viếng Đình trong suốt 3 ngày diễn ra lễ hội! Kèm theo voucher giảm 20% các món ăn dân dã cho khách mặc trang phục áo bà ba mộc mạc nhé. 🛶🌿',
    likes: 128,
    comments: 18
  },
  {
    id: '3',
    locationId: 'dinh-binh-my',
    author: 'Gia Đình nhà Su',
    role: 'tourist',
    avatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=150',
    time: '1 ngày trước',
    content: 'Cuối tuần rồi gia đình mình được nghe các bác lớn tuổi kể chuyện khai hoang mở độ rất thú vị. Hai bé nhà mình háo hức ghi chép lại làm tư liệu môn lịch sử. Có ai biết gần đây có cơ sở tráng bánh tráng thủ công nào cho tham quan không ạ? Mình muốn dẫn con đi.',
    images: ['https://images.unsplash.com/photo-1610014077699-b132ee9eabc9?auto=format&fit=crop&q=80'],
    likes: 89,
    comments: 15
  },
  {
    id: '4',
    locationId: 'dinh-binh-my',
    author: 'Nông trại Xanh Củ Chi',
    role: 'zone',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
    verified: true,
    time: '2 ngày trước',
    content: '@Gia Đình nhà Su: Chào bạn, nông trại bọn mình cách đình 3 cây số có xưởng tráng bánh truyền thống nhé. Gia đình có thể cho các bé tự tay tráng và phơi bánh, chiều mai 2h rảnh cứ ghé tụi mình hỗ trợ miễn phí vé tham quan xưởng!',
    likes: 56,
    comments: 3
  },
  // Posts for Vườn Trái Cây Trung An
  {
    id: '5',
    locationId: 'vuon-trung-an',
    author: 'Phòng Nông nghiệp huyện Củ Chi',
    role: 'government',
    avatar: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&q=80&w=150',
    verified: true,
    time: '3 giờ trước',
    content: 'Thông báo: Tuần tới dự báo có mưa lớn kéo dài. Đề nghị các nhà vườn khu vực Trung An chủ động khơi thông mương liếp, tránh ngập úng gốc sầu riêng và măng cụt. Tổ khuyến nông sẽ đi kiểm tra và hỗ trợ bà con từ sáng thứ 2.',
    likes: 112,
    comments: 10
  },
  {
    id: '6',
    locationId: 'vuon-trung-an',
    author: 'Gia Đình Táo Đỏ',
    role: 'tourist',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=150',
    time: '4 giờ trước',
    content: 'Sáng nay ghé thăm Vườn trái cây, bọn trẻ con thích mê vì được tận tay hái chôm chôm từ trên cây xuống. Quả ngọt, giòn và siêu tươi! Các cô chú chủ vườn còn hướng dẫn cách ủ phân hữu cơ rất hay nữa. Sẽ sớm quay lại nhổ cỏ phụ các cô! 🌳🍎',
    images: ['https://images.unsplash.com/photo-1622288062590-78a4eaee82f4?auto=format&fit=crop&q=80'],
    likes: 310,
    comments: 24
  },
  {
    id: '7',
    locationId: 'vuon-trung-an',
    author: 'Nhà vườn Cô Tư',
    role: 'zone',
    avatar: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&q=80&w=150',
    verified: true,
    time: '1 ngày trước',
    content: 'Cảm ơn các con đã ghé ủng hộ vườn nhà nha! Sắp tới vào mùa măng cụt chín rộ (cuối tháng 5), vườn sẽ có tiệc buffet trái cây dân dã dọc bờ kênh. Nhà mình ai muốn giữ chỗ trước thì nhắn tin cho Cô Tư nhé.',
    likes: 195,
    comments: 42
  }
];

export default function Heritage() {
  const [selectedLocationId, setSelectedLocationId] = useState<string>(MOCK_LOCATIONS[0].id);
  const [filter, setFilter] = useState<Role>('all');
  const [activeVoice, setActiveVoice] = useState(false);

  const currentLocation = MOCK_LOCATIONS.find(loc => loc.id === selectedLocationId) || MOCK_LOCATIONS[0];
  
  const filteredPosts = MOCK_POSTS.filter(p => 
    p.locationId === selectedLocationId && 
    (filter === 'all' || p.role === filter)
  );

  return (
    <main className="w-full h-screen overflow-y-auto overflow-x-hidden bg-surface flex flex-col relative scroll-smooth text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container">
      {/* Nút quay lại */}
      <div className="absolute top-8 left-8 z-50">
        <Link to="/planner">
          <button className="w-12 h-12 bg-surface-container-lowest/90 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-surface-container-high transition-all group shadow-sm border border-outline">
            <ArrowLeft className="w-6 h-6 text-on-surface group-hover:-translate-x-1 transition-transform duration-300" />
          </button>
        </Link>
      </div>

       {/* Hero Header */}
      <section className="relative h-[45vh] md:h-[55vh] w-full shrink-0 flex items-end transition-all duration-700">
        <div className="absolute inset-0">
          <img 
            key={currentLocation.image}
            src={currentLocation.image} 
            alt={currentLocation.name} 
            className="w-full h-full object-cover sepia-[0.3] opacity-90 animate-in fade-in duration-1000" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-surface/90 via-surface/30 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-16 lg:px-24 pb-16">
          <div className="max-w-3xl animate-in slide-in-from-bottom-4 duration-700 fade-in">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-surface-container-lowest/80 text-on-surface font-label text-sm font-medium rounded-full mb-6 border border-outline shadow-sm backdrop-blur-md">
              {currentLocation.id === 'vuon-trung-an' ? <Leaf className="w-4 h-4 text-primary" /> : <Building className="w-4 h-4 text-primary" />} 
              {currentLocation.type}
            </span>
            <h1 className="font-headline text-5xl md:text-6xl font-bold text-on-surface leading-tight tracking-tight mb-4 drop-shadow-md">
              {currentLocation.name}
            </h1>
            <p className="font-body text-lg text-on-surface-variant max-w-2xl leading-relaxed font-medium drop-shadow-sm line-clamp-3">
              {currentLocation.description}
            </p>
          </div>
        </div>
      </section>

      {/* Location Selector Tabs */}
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 lg:px-16 -mt-10 relative z-20 mb-4">
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none snap-x">
          {MOCK_LOCATIONS.map(loc => (
            <button 
              key={loc.id}
              onClick={() => setSelectedLocationId(loc.id)}
              className={`flex items-center gap-4 px-6 py-4 rounded-2xl min-w-[300px] snap-start transition-all duration-300 border backdrop-blur-sm ${selectedLocationId === loc.id ? 'bg-primary text-on-primary border-primary shadow-lg lg:scale-105' : 'bg-surface-container-lowest text-on-surface border-outline hover:bg-surface-container hover:shadow-md'}`}
            >
              <img src={loc.image} alt={loc.name} className={`w-14 h-14 rounded-xl object-cover transition-all ${selectedLocationId === loc.id ? 'ring-2 ring-on-primary/50' : ''}`} />
              <div className="text-left flex-1">
                <p className={`font-headline font-bold text-base line-clamp-1 ${selectedLocationId === loc.id ? 'text-on-primary' : 'text-on-surface'}`}>{loc.name}</p>
                <p className={`font-label text-xs mt-1 line-clamp-1 ${selectedLocationId === loc.id ? 'text-primary-container/80' : 'text-on-surface-variant'}`}>{loc.type}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 lg:px-16 pb-16 pt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 flex-1">
        
        {/* Cột trái: Nền tảng Cộng đồng (Feed) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Post Input */}
          <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline">
            <h2 className="font-headline font-bold text-lg text-on-surface mb-4 border-b border-outline pb-2">
              Chia sẻ về {currentLocation.name}
            </h2>
            <div className="flex gap-4">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150" alt="Your Avatar" className="w-12 h-12 rounded-full object-cover shrink-0" />
              <div className="flex-1">
                <textarea 
                  placeholder={`Mọi người đang nghĩ gì về ${currentLocation.name}?`} 
                  className="w-full bg-surface-container rounded-xl p-4 text-on-surface placeholder:text-on-surface-variant outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none font-body"
                  rows={3}
                ></textarea>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex gap-2">
                    <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary-container/30 rounded-full transition-colors tooltip" aria-label="Đính kèm ảnh">
                      <Camera className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary-container/30 rounded-full transition-colors" aria-label="Chỉ định địa điểm">
                      <MapPin className="w-5 h-5" />
                    </button>
                  </div>
                  <button className="bg-primary text-on-primary px-6 py-2 rounded-full font-label font-bold text-sm transition-all hover:opacity-90 shadow-sm">
                    Đăng tải
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button 
              onClick={() => setFilter('all')}
              className={`px-5 py-2 rounded-full font-label text-sm whitespace-nowrap transition-all border ${filter === 'all' ? 'bg-primary text-on-primary border-primary' : 'bg-surface-container text-on-surface-variant border-outline hover:bg-surface-container-high'}`}
            >
              Tất cả bài viết
            </button>
            <button 
              onClick={() => setFilter('government')}
              className={`px-5 py-2 rounded-full font-label text-sm whitespace-nowrap transition-all border flex items-center gap-2 ${filter === 'government' ? 'bg-error text-white border-error' : 'bg-surface-container text-on-surface-variant border-outline hover:bg-surface-container-high'}`}
            >
              <ShieldCheck className="w-4 h-4" /> CQ Quản lý
            </button>
            <button 
              onClick={() => setFilter('zone')}
              className={`px-5 py-2 rounded-full font-label text-sm whitespace-nowrap transition-all border flex items-center gap-2 ${filter === 'zone' ? 'bg-secondary text-on-secondary border-secondary' : 'bg-surface-container text-on-surface-variant border-outline hover:bg-surface-container-high'}`}
            >
              <Building className="w-4 h-4" /> Nhà Vườn/Dịch Vụ
            </button>
            <button 
              onClick={() => setFilter('tourist')}
              className={`px-5 py-2 rounded-full font-label text-sm whitespace-nowrap transition-all border flex items-center gap-2 ${filter === 'tourist' ? 'bg-tertiary text-on-tertiary border-tertiary' : 'bg-surface-container text-on-surface-variant border-outline hover:bg-surface-container-high'}`}
            >
              <MapPin className="w-4 h-4" /> Khách Du Lịch
            </button>
          </div>

          {/* Feed List */}
          <div className="flex flex-col gap-6">
            {filteredPosts.length === 0 ? (
              <div className="bg-surface-container-lowest rounded-2xl p-8 text-center border border-outline">
                <p className="text-on-surface-variant">Chưa có bài viết nào trong mục này hãy là người đầu tiên chia sẻ!</p>
              </div>
            ) : (
              filteredPosts.map((post) => (
                <div key={post.id} className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline hover:shadow-md transition-shadow animate-in slide-in-from-bottom-2 fade-in duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <img src={post.avatar} alt={post.author} className="w-12 h-12 rounded-full object-cover border border-outline flex-shrink-0" />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-headline font-bold text-on-surface">{post.author}</span>
                        {post.verified && <CheckCircle2 className="w-4 h-4 text-primary" />}
                      </div>
                      <div className="flex items-center gap-2 text-xs font-label mt-0.5">
                        <span className={`px-2 py-0.5 rounded-full ${
                          post.role === 'government' ? 'bg-error/10 text-error' : 
                          post.role === 'zone' ? 'bg-secondary-container text-on-secondary-container' : 
                          'bg-tertiary-container text-on-tertiary-container'
                        }`}>
                          {post.role === 'government' ? 'Chính quyền' : post.role === 'zone' ? 'Ban quản lý/Dịch vụ' : 'Du khách'}
                        </span>
                        <span className="text-on-surface-variant">&bull; {post.time}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-on-surface-variant text-base leading-relaxed mb-4 whitespace-pre-wrap">
                    {post.content}
                  </p>

                  {post.images && post.images.length > 0 && (
                    <div className="mb-4 rounded-xl overflow-hidden border border-outline">
                      <img src={post.images[0]} alt="Post attachment" className="w-full max-h-80 object-cover hover:scale-105 transition-transform duration-500" />
                    </div>
                  )}

                  <div className="flex items-center gap-6 pt-4 border-t border-outline/50">
                    <button className="flex items-center gap-2 text-sm font-label text-on-surface-variant hover:text-primary transition-colors">
                      <Heart className="w-5 h-5" /> {post.likes}
                    </button>
                    <button className="flex items-center gap-2 text-sm font-label text-on-surface-variant hover:text-primary transition-colors">
                      <MessageCircle className="w-5 h-5" /> {post.comments} bình luận
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Cột phải: Thông tin Di tích & Tiện ích */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Audio Guide */}
          <section className="bg-surface-container-lowest rounded-2xl p-6 relative overflow-hidden shadow-sm border border-outline">
            <div className="flex items-center justify-between mb-6 relative z-10">
              <h3 className="font-headline text-lg font-bold text-on-surface">Thuyết minh Tự động</h3>
              <div className="flex items-center gap-1 bg-surface-container rounded-lg px-2 py-1 border border-outline text-xs font-medium cursor-pointer">
                <span className="text-on-surface-variant">VN</span>
                <ChevronDown className="w-3 h-3 text-on-surface-variant" />
              </div>
            </div>

            <div className="flex flex-col gap-4 relative z-10">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setActiveVoice(!activeVoice)}
                  className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center hover:bg-primary-container transition-all shadow-md shrink-0"
                >
                  {activeVoice ? <span className="w-4 h-4 bg-on-primary rounded-sm shadow-sm" /> : <Play className="w-6 h-6 ml-1" fill="currentColor" />}
                </button>
                <div className="flex-1">
                  <p className="font-label text-xs text-on-surface-variant font-medium mb-1 line-clamp-1">{currentLocation.type}</p>
                  <h4 className="font-headline text-sm font-bold text-on-surface line-clamp-1">{currentLocation.audioTitle}</h4>
                </div>
              </div>

              <div className={`w-full bg-surface-container-highest rounded-full h-1 cursor-pointer group mt-2 ${activeVoice ? 'animate-pulse' : ''}`}>
                <div className={`bg-primary h-1 rounded-full ${activeVoice ? 'w-1/2 transition-all duration-3000' : 'w-0'}`} />
              </div>
            </div>
          </section>

          {/* Quick Info */}
          <section className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline animate-in slide-in-from-right-4 fade-in duration-500">
            <h3 className="font-headline text-lg font-bold text-on-surface mb-4">Thông tin nhanh</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-on-surface">Địa chỉ</p>
                  <p className="text-sm text-on-surface-variant line-clamp-2">{currentLocation.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Building className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-on-surface">Đơn vị quản lý</p>
                  <p className="text-sm text-on-surface-variant">{currentLocation.manager}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-error shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-on-surface">Hỗ trợ khẩn cấp</p>
                  <p className="text-sm text-error font-medium">{currentLocation.phone}</p>
                </div>
              </li>
            </ul>
          </section>

          {/* Quy định chung */}
          <section className="bg-error/5 border border-error/20 rounded-2xl p-6">
            <h3 className="font-headline text-error font-bold mb-2 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5" /> Quy định cộng đồng
            </h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Khu vực diễn đàn dành để gắn kết các bên tại <strong>{currentLocation.name}</strong>. Nghiêm cấm các phát ngôn sai lệch lịch sử hoặc quảng cáo rác. Chính quyền bảo lưu quyền ẩn/xóa tin vi phạm.
            </p>
          </section>

        </div>
      </div>
    </main>
  );
}
