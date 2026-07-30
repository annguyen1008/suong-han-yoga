import React, { useEffect, useState } from 'react';

export default function LandingPage() {
  const formatDateInput = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const today = formatDateInput(new Date());
  const [selectedClass, setSelectedClass] = useState('Lớp Luyện Thở');
  const [selectedInstructor, setSelectedInstructor] = useState('Master Ngọc Anh');
  const [selectedDate, setSelectedDate] = useState(today);
  const [bookingSummary, setBookingSummary] = useState(null);
  const [showNotification, setShowNotification] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (!showNotification) return undefined;

    const startFadeOut = window.setTimeout(() => {
      setIsClosing(true);
    }, 2500);

    const hideNotification = window.setTimeout(() => {
      setShowNotification(false);
      setIsClosing(false);
      setBookingSummary(null);
    }, 3000);

    return () => {
      window.clearTimeout(startFadeOut);
      window.clearTimeout(hideNotification);
    };
  }, [showNotification]);

  const handleBooking = (event) => {
    event.preventDefault();
    const summary = {
      className: selectedClass,
      instructor: selectedInstructor,
      date: selectedDate,
    };

    setBookingSummary(summary);
    setIsClosing(false);
    setShowNotification(true);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF5] text-[#4A4F41] selection:bg-[#8AA07B] selection:text-white">
      
      {/* Header */}
      <nav className="flex justify-between items-center px-8 py-5 bg-[#FAFAF5]/80 backdrop-blur-md fixed w-full z-50 top-0 border-b border-[#8AA07B]/10">
        <div className="text-2xl font-['Playfair_Display'] font-bold tracking-wider text-[#5C6B50]">
          SƯƠNG HÀN <span className="font-light text-xs tracking-normal italic block text-[#8AA07B]">Yoga & Meditation</span>
        </div>
        <div className="space-x-10 hidden md:flex text-[#4A4F41] font-medium text-sm uppercase tracking-widest">
          <a href="#about" className="hover:text-[#8AA07B] transition">Không Gian</a>
          <a href="#classes" className="hover:text-[#8AA07B] transition">Lớp Học</a>
          <a href="#teachers" className="hover:text-[#8AA07B] transition">Giảng Viên</a>
        </div>
        <button className="bg-[#8AA07B] text-white px-8 py-2.5 rounded-full hover:bg-[#5C6B50] transition duration-300 text-sm tracking-wide font-medium shadow-md">
          Đặt Lịch Tập
        </button>
      </nav>

      {/* Hero Section - Ảnh nền tĩnh ban đầu */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#3A4333]">
        <div className="absolute inset-0 z-0 bg-[#3A4333]">
          <img
            src="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1600&q=80"
            alt="Hình nền sáng ban đầu"
            className="h-full w-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2A3025]/20 via-transparent to-[#FAFAF5]/40" />
        </div>

        <div className="relative z-20 w-full px-4 pb-12 pt-24 sm:pt-28 md:pb-16">
          <div className="mx-auto max-w-5xl text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.4em] text-[#DDE5D4] drop-shadow-md">Hít vào bình yên, thở ra muộn phiền</p>
            <h1 className="mb-8 text-6xl font-['Playfair_Display'] font-bold leading-tight text-white drop-shadow-2xl md:text-8xl">
              Hành Trình <br /><span className="italic font-light text-[#E5EDDB]">Tỉnh Thức</span>
            </h1>
          </div>

          {/* Thanh Tìm Lớp Tập */}
          <form onSubmit={handleBooking} className="mx-auto mt-10 w-full max-w-4xl rounded-[2rem] border border-white/50 bg-white/95 p-2 shadow-xl backdrop-blur-md">
            <div className="flex flex-col items-stretch divide-y divide-gray-100 rounded-[1.5rem] md:flex-row md:divide-x md:divide-y-0">
              <label className="flex-1 w-full p-4 pl-6 transition hover:bg-[#FAFAF5] md:rounded-l-[1.5rem] md:rounded-tr-none">
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[#8AA07B]">Môn Tập</p>
                <select
                  value={selectedClass}
                  onChange={(event) => setSelectedClass(event.target.value)}
                  className="w-full bg-transparent font-medium text-[#4A4F41] outline-none"
                >
                  <option>Lớp Luyện Thở</option>
                  <option>Thiền Chuông Chữa Lành</option>
                  <option>Workshop GPS Hạnh Phúc</option>
                </select>
              </label>
              <label className="flex-1 w-full p-4 pl-6 transition hover:bg-[#FAFAF5]">
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[#8AA07B]">Giảng Viên</p>
                <select
                  value={selectedInstructor}
                  onChange={(event) => setSelectedInstructor(event.target.value)}
                  className="w-full bg-transparent font-medium text-[#4A4F41] outline-none"
                >
                  <option>Master Ngọc Anh</option>
                  <option>Master Minh Đăng</option>
                  <option>Master Thanh Hà</option>
                </select>
              </label>
              <label className="flex-1 w-full p-4 pl-6 transition hover:bg-[#FAFAF5]">
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[#8AA07B]">Ngày Tập</p>
                <input
                  type="date"
                  min={today}
                  value={selectedDate}
                  onChange={(event) => setSelectedDate(event.target.value)}
                  className="w-full bg-transparent font-medium text-[#4A4F41] outline-none"
                />
              </label>
              <button
                type="submit"
                className="m-2 w-full rounded-[1.2rem] bg-[#8AA07B] px-10 py-5 text-sm font-semibold tracking-wide text-white shadow-md transition hover:bg-[#5C6B50] hover:shadow-lg md:w-auto"
              >
                Tham Gia
              </button>
            </div>
          </form>

          {showNotification && bookingSummary && (
            <div className="pointer-events-none fixed left-1/2 top-24 z-[60] flex w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 justify-center px-2 sm:px-0">
              <div className={`w-full rounded-[1.5rem] border border-[#8AA07B]/20 bg-[#F4F7EE] px-5 py-4 shadow-[0_20px_45px_rgba(92,107,80,0.22)] backdrop-blur-md transition-all duration-500 ${isClosing ? 'translate-y-2 opacity-0' : 'translate-y-0 opacity-100'}`}>
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#8AA07B]/15 text-[#5C6B50]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                      <path d="M5 12.5 9.5 17 19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#5C6B50]">Đặt lịch thành công</p>
                    <div className="mt-2 space-y-1 text-sm text-[#4A4F41]">
                      <p><span className="font-semibold">Môn tập:</span> {bookingSummary.className}</p>
                      <p><span className="font-semibold">Giảng viên:</span> {bookingSummary.instructor}</p>
                      <p><span className="font-semibold">Ngày:</span> {new Date(`${bookingSummary.date}T00:00:00`).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Services Section */}
      <section id="classes" className="pt-40 pb-24 bg-[#FAFAF5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-['Playfair_Display'] font-bold text-[#5C6B50] mb-6">Trải Nghiệm Trị Liệu</h2>
            <div className="w-16 h-px bg-[#8AA07B] mx-auto opacity-70"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="group cursor-pointer">
              <div className="overflow-hidden mb-6 relative rounded-[2rem] shadow-sm">
                <img src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1000&auto=format&fit=crop" alt="Lớp luyện thở" className="w-full h-80 object-cover group-hover:scale-105 transition duration-700 ease-in-out" />
              </div>
              <h3 className="text-2xl font-['Playfair_Display'] font-semibold mb-3 text-[#4A4F41] group-hover:text-[#8AA07B] transition text-center">Lớp Luyện Thở Sương Hàn</h3>
              <p className="text-gray-500 font-light leading-relaxed text-center px-4">Khóa học chuyên sâu hướng dẫn kỹ thuật thở đúng cách giúp xoa dịu hệ thần kinh, giải tỏa căng thẳng và đặc trị mất ngủ kinh niên.</p>
            </div>
            <div className="group cursor-pointer">
              <div className="overflow-hidden mb-6 relative rounded-[2rem] shadow-sm">
                <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1000&auto=format&fit=crop" alt="Thiền chuông chữa lành" className="w-full h-80 object-cover group-hover:scale-105 transition duration-700 ease-in-out" />
              </div>
              <h3 className="text-2xl font-['Playfair_Display'] font-semibold mb-3 text-[#4A4F41] group-hover:text-[#8AA07B] transition text-center">Thiền Chuông Chữa Lành</h3>
              <p className="text-gray-500 font-light leading-relaxed text-center px-4">Thực hành sóng âm và thiền chuông trực tiếp giúp tác động sâu vào các tế bào, mang lại sự thư thái tối đa cho tâm hồn.</p>
            </div>
            <div className="group cursor-pointer">
              <div className="overflow-hidden mb-6 relative rounded-[2rem] shadow-sm">
                <img src="https://images.unsplash.com/photo-1506126279646-a697353d3166?q=80&w=1000&auto=format&fit=crop" alt="Workshop kết nối" className="w-full h-80 object-cover group-hover:scale-105 transition duration-700 ease-in-out" />
              </div>
              <h3 className="text-2xl font-['Playfair_Display'] font-semibold mb-3 text-[#4A4F41] group-hover:text-[#8AA07B] transition text-center">Workshop & Khóa Học Kết Nối</h3>
              <p className="text-gray-500 font-light leading-relaxed text-center px-4">Các khóa học chuyên đề như "GPS Hạnh Phúc", hướng dẫn kỹ năng thấu hiểu bản thân và xây dựng gia đình hòa hợp.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F1E8] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="overflow-hidden rounded-[2rem] shadow-lg">
              <img src="https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?q=80&w=1200&auto=format&fit=crop" alt="Không gian sống tỉnh thức" className="h-[420px] w-full object-cover" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#8AA07B] mb-4">Nội Thất & Decor Peaceful</p>
              <h3 className="text-4xl md:text-5xl font-['Playfair_Display'] font-bold text-[#5C6B50] mb-6">Không Gian Sống Tỉnh Thức</h3>
              <p className="text-lg leading-8 text-[#4A4F41] font-light">Chúng tôi hỗ trợ tư vấn, bài trí không gian sống hài hòa, yên bình phục vụ cho việc hành thiền và thư giãn ngay tại chính ngôi nhà của bạn.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#4A4F41] text-[#FAFAF5]/80 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="text-3xl font-['Playfair_Display'] font-bold text-white mb-4">SƯƠNG HÀN</div>
          <p className="font-light mb-8 max-w-md mx-auto italic">"Bình yên không phải là đứng giữa khoảng trời không giông bão, mà là giữ tâm tĩnh lặng giữa chốn phong ba."</p>
          <div className="space-y-3 mb-10 text-sm md:text-base">
            <p><span className="font-semibold text-white">Cơ sở 1:</span> 301A Lê Đại Hành, Pleiku, Gia Lai</p>
            <p><span className="font-semibold text-white">Cơ sở 2:</span> Số 25 Đường số 2, P. Quy Nhơn, Gia Lai</p>
            <p><span className="font-semibold text-white">Hotline:</span> 0976.887.679</p>
            <p><span className="font-semibold text-white">Email:</span> lienhe@suonghanpeaceful.com</p>
          </div>
          <div className="border-t border-white/10 pt-8 text-sm font-light">
            © 2026 Sương Hàn Yoga & Meditation. Namaste.
          </div>
        </div>
      </footer>
    </div>
  );
}