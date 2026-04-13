// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Link } from 'react-router-dom';
const Slider = () => {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={50}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      scrollbar={{ draggable: true }}
      autoplay={{ delay: 5000 }}
      loop={true}
    >
      <SwiperSlide>
        <div className="relative bg-cover min-h-[384px] text-white flex items-center text-center" style={{ backgroundImage: "url('src/assets/header.jpg')" }}>
          <div className='absolute inset-0 z-0 bg-gray-800/40'></div>
          <div className='container relative'>
            <h1 className='text-2xl lg:text-4xl xl:text-5xl font-black uppercase mb-4'>Welcome to the Product Store</h1>
            <Link to="/products">
              <button type='button' className='btn-primary'>See Products</button>
            </Link>
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="relative bg-cover min-h-[384px] text-white flex items-center text-center" style={{ backgroundImage: "url('src/assets/header.jpg')" }}>
          <div className='absolute inset-0 z-0 bg-gray-800/40'></div>
          <div className='container relative'>
            <h1 className='text-2xl lg:text-4xl xl:text-5xl font-black uppercase mb-4'>Lorem Ipsum Slide 2</h1>
            <Link to="/products">
              <button type='button' className='btn-primary'>See Products</button>
            </Link>
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="relative bg-cover min-h-[384px] text-white flex items-center text-center" style={{ backgroundImage: "url('src/assets/header.jpg')" }}>
          <div className='absolute inset-0 z-0 bg-gray-800/40'></div>
          <div className='container relative'>
            <h1 className='text-2xl lg:text-4xl xl:text-5xl font-black uppercase mb-4'>Lorem Ipsum Slide 3</h1>
            <Link to="/products">
              <button type='button' className='btn-primary'>See Products</button>
            </Link>
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="relative bg-cover min-h-[384px] text-white flex items-center text-center" style={{ backgroundImage: "url('src/assets/header.jpg')" }}>
          <div className='absolute inset-0 z-0 bg-gray-800/40'></div>
          <div className='container relative'>
            <h1 className='text-2xl lg:text-4xl xl:text-5xl font-black uppercase mb-4'>Lorem Ipsum Slide 4</h1>
            <Link to="/products">
              <button type='button' className='btn-primary'>See Products</button>
            </Link>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
};
export default Slider;