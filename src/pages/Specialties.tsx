import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { ShoppingBag, ArrowLeft, Plus, Minus, X, Info, Search, ShoppingCart, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Specialty {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  description: string;
  category: string;
}

const SPECIALTIES: Specialty[] = [
  {
    id: '1',
    name: 'Rau Móp Muối Chua',
    price: 65000,
    unit: 'Hũ 500g',
    image: 'https://danviet.ex-cdn.com/files/f1/296231569849192448/2023/9/14/eed132e19a463303f67f3aa89bf23102-1694256082-800-width640height640-1694656257085-1694656257277874959193.jpeg',
    description: 'Đặc sản trứ danh ven sông Sài Gòn, vị chua thanh, giòn rụm. Thích hợp ăn kèm thịt luộc hoặc nấu canh chua cá lăng.',
    category: 'Thực phẩm'
  },
  {
    id: '2',
    name: 'Bò Tơ Củ Chi (Chế biến sẵn)',
    price: 250000,
    unit: 'Phần 500g',
    image: 'https://tuyhoafoods.vn/wp-content/uploads/2024/03/image-148.png',
    description: 'Thịt bò tơ chính gốc 100% Củ Chi mềm, da giòn sực. Đã được ướp theo vị truyền thống, tặng kèm rau rừng tươi và mắm nêm đậm đà.',
    category: 'Món ăn'
  },
  {
    id: '3',
    name: 'Măng Cụt Lái Thiêu / Trung An',
    price: 85000,
    unit: '1 Kg',
    image: 'https://cdn2.fptshop.com.vn/unsafe/1920x0/filters:format(webp):quality(75)/2024_1_17_638411194870995791_cach-an-mang-cut-11.jpg',
    description: 'Măng cụt thu hoạch mỗi sáng sớm tại nhà vườn. Trái nhỏ, vỏ mỏng mịn, múi chua chua ngọt ngọt vô cùng thanh mát.',
    category: 'Trái cây'
  },
  {
    id: '4',
    name: 'Bánh Tráng Phơi Sương',
    price: 40000,
    unit: 'Xấp 500g',
    image: 'https://dacsantayninh.info/wp-content/uploads/2015/06/banh-trang-phoi-suong-ngoc-han-2.jpg',
    description: 'Bánh tráng thủ công dẻo thơm, làm từ gạo tẻ nguyên chất, phơi sương tự nhiên lúc nửa đêm để có độ mềm tự nhiên.',
    category: 'Đặc sản khô'
  },
  {
    id: '5',
    name: 'Cá Lăng Sông Cắt Khúc',
    price: 180000,
    unit: '1 Kg',
    image: 'https://product.hstatic.net/200000401369/product/unnamed_9f1fe6eae95e4fe593634cee83881725.png',
    description: 'Cá lăng đánh bắt tự nhiên trên sông Sài Gòn đoạn qua Bình Mỹ. Đã làm sạch và cắt khúc. Thịt chắc, ngọt, không có xương dăm.',
    category: 'Thực phẩm tươi'
  },
  {
    id: '6',
    name: 'Dừa Xiêm Lùn',
    price: 18000,
    unit: '1 Trái',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR693k2JLKh6oyCFvbU2mNcX9VBQFwp243Nhg&s',
    description: 'Dừa trồng ngay tại bãi đất phù sa Bình Mỹ, nước ngọt lịm, giải khát tức thì cho ngày hè rực nắng.',
    category: 'Trái cây'
  }
];

export default function Specialties() {
  const [cart, setCart] = useState<{ [id: string]: number }>({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('Tất cả');

  const categories = ['Tất cả', ...Array.from(new Set(SPECIALTIES.map(item => item.category)))];

  const addToCart = (id: string) => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const updateQuantity = (id: string, amount: number) => {
    setCart(prev => {
      const current = prev[id] || 0;
      const next = current + amount;
      if (next <= 0) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: next };
    });
  };

  const totalItems = Object.values(cart).reduce((sum, count) => sum + count, 0);
  const totalPrice = Object.entries(cart).reduce((sum, [id, count]) => {
    const item = SPECIALTIES.find(p => p.id === id);
    return sum + (item ? item.price * count : 0);
  }, 0);

  const filteredItems = activeCategory === 'Tất cả' 
    ? SPECIALTIES 
    : SPECIALTIES.filter(item => item.category === activeCategory);

  return (
    <>
      <Sidebar />
      <main className="w-full min-h-screen bg-surface flex flex-col md:pl-64 text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container">
      {/* Mobile back button if hidden sidebar */}
      <div className="absolute top-4 left-4 z-50 md:hidden">
        <Link to="/">
          <button className="w-12 h-12 bg-surface-container-lowest/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm border border-outline">
            <ArrowLeft className="w-6 h-6 text-on-surface" />
          </button>
        </Link>
      </div>

      {/* Hero section */}
      <section className="relative h-64 md:h-80 w-full shrink-0 flex items-end">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1605553551571-0ae2831c26b3?auto=format&fit=crop&q=80" 
            alt="Local market" 
            className="w-full h-full object-cover opacity-80 sepia-[0.2]" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-surface/80 via-surface/40 to-transparent" />
        </div>
        <div className="relative z-10 w-full px-6 md:px-12 pb-8">
          <div className="flex items-center gap-2 px-3 py-1 bg-surface-container-lowest/80 backdrop-blur w-max rounded-full border border-outline mb-4">
            <Leaf className="w-4 h-4 text-primary" />
            <span className="font-label text-sm text-on-surface-variant font-medium">Nông sản sạch địa phương</span>
          </div>
          <h1 className="font-headline font-black text-4xl md:text-5xl tracking-tight mb-2 text-on-surface drop-shadow-md">
            Đặc Sản Bình Mỹ
          </h1>
          <p className="font-body text-base md:text-lg text-on-surface-variant max-w-2xl font-medium drop-shadow-sm">
            Hương vị quê nhà tươi ngon nhất từ các nhà vườn và cơ sở sản xuất tại địa phương. Đặt trước ngay trên hệ thống để được chuẩn bị chu đáo nhất.
          </p>
        </div>
      </section>

      <div className="flex-1 w-full px-6 md:px-12 py-8 relative">
        {/* Category filters */}
        <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-none mb-4">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-label text-sm whitespace-nowrap transition-all border ${
                activeCategory === cat 
                  ? 'bg-primary text-on-primary border-primary shadow-sm' 
                  : 'bg-surface-container-lowest text-on-surface border-outline hover:bg-surface-container'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <div key={item.id} className="bg-surface-container-lowest border border-outline rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col">
              <div className="h-48 w-full relative overflow-hidden">
                <img src={item.image} referrerPolicy="no-referrer" alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 bg-surface/90 backdrop-blur px-2 py-1 rounded text-xs font-label text-on-surface shadow-sm">
                  {item.category}
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-headline font-bold text-lg text-on-surface mb-1">{item.name}</h3>
                <p className="font-body text-sm text-on-surface-variant line-clamp-2 mb-4">
                  {item.description}
                </p>
                <div className="mt-auto flex items-center justify-between">
                  <div>
                    <span className="font-headline font-bold text-lg text-primary">
                      {item.price.toLocaleString('vi-VN')} đ
                    </span>
                    <span className="text-on-surface-variant text-sm block">/ {item.unit}</span>
                  </div>
                  <button 
                    onClick={() => addToCart(item.id)}
                    className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors cursor-pointer shadow-sm"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Cart Button */}
      {totalItems > 0 && (
        <button 
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-6 right-6 z-50 bg-primary text-on-primary p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center gap-2 font-label font-bold"
        >
          <div className="relative">
            <ShoppingBag className="w-6 h-6" />
            <span className="absolute -top-2 -right-2 bg-error text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-primary">
              {totalItems}
            </span>
          </div>
          <span className="hidden sm:inline-block ml-1">
            {totalPrice.toLocaleString('vi-VN')} đ
          </span>
        </button>
      )}

      {/* Shopping Cart Drawer / Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={() => setIsCartOpen(false)} />
          <div className="w-full md:w-[400px] h-full bg-surface shadow-2xl relative z-10 flex flex-col animate-in slide-in-from-right duration-300">
            <div className="p-6 border-b border-outline flex items-center justify-between bg-surface-container-lowest">
              <h2 className="font-headline font-bold text-xl flex items-center gap-2 text-on-surface">
                <ShoppingCart className="w-6 h-6 text-primary" />
                Đơn đặt trước
              </h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-surface-container rounded-full text-on-surface-variant">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              {Object.keys(cart).length === 0 ? (
                <div className="text-center py-12 text-on-surface-variant">
                  <ShoppingBag className="w-12 h-12 mx-auto mb-4 opacity-20" />
                  <p>Giỏ hàng của bạn đang trống</p>
                </div>
              ) : (
                Object.entries(cart).map(([id, quantity]) => {
                  const item = SPECIALTIES.find(p => p.id === id)!;
                  return (
                    <div key={id} className="flex gap-4 border border-outline rounded-xl p-3 bg-surface-container-lowest shadow-sm">
                      <img src={item.image} referrerPolicy="no-referrer" alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <p className="font-headline font-bold text-sm line-clamp-1">{item.name}</p>
                          <p className="text-xs text-primary font-medium mt-1">{(item.price * quantity).toLocaleString('vi-VN')} đ</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button onClick={() => updateQuantity(id, -1)} className="w-7 h-7 rounded bg-surface-container flex items-center justify-center hover:bg-surface-container-high transition">
                            <Minus className="w-3 h-3 text-on-surface" />
                          </button>
                          <span className="font-label text-sm font-bold w-4 text-center">{quantity}</span>
                          <button onClick={() => updateQuantity(id, 1)} className="w-7 h-7 rounded bg-surface-container flex items-center justify-center hover:bg-surface-container-high transition">
                            <Plus className="w-3 h-3 text-on-surface" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}

              {/* Basic Form */}
              {totalItems > 0 && (
                <div className="mt-4 pt-6 border-t border-outline flex flex-col gap-4">
                  <h3 className="font-headline font-bold text-sm">Thông tin nhận hàng</h3>
                  <input type="text" placeholder="Họ và tên" className="w-full p-3 rounded-lg bg-surface-container border border-outline focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
                  <input type="tel" placeholder="Số điện thoại" className="w-full p-3 rounded-lg bg-surface-container border border-outline focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
                  <textarea placeholder="Ghi chú (Ngày nhận, điểm lưu trú...)" className="w-full p-3 rounded-lg bg-surface-container border border-outline focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none h-24" />
                </div>
              )}
            </div>

            {totalItems > 0 && (
              <div className="p-6 border-t border-outline bg-surface-container-lowest">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-label text-on-surface-variant font-medium">Tổng tạm tính</span>
                  <span className="font-headline font-bold text-xl text-primary">{totalPrice.toLocaleString('vi-VN')} đ</span>
                </div>
                <button className="w-full py-4 bg-primary text-on-primary rounded-xl font-label font-bold text-lg hover:opacity-90 transition shadow-sm">
                  Gửi yêu cầu đặt trước
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
    </>
  );
}
