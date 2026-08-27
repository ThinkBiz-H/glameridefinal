import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { resolveImageUrl } from "@/api/client";

type Banner = {
  id: string | number;
  img: string;
  cat_name?: string;
  cat_subtitle?: string;
};

export function HeroSlider({ banners = [] }: { banners: Banner[] }) {
  console.log("Banner Count:", banners.length);
  console.log("Banners:", banners);

  if (!banners.length) return null;

  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      slidesPerView={1}
      spaceBetween={0}
      loop={banners.length > 1}
      speed={800}
      observer={true}
      observeParents={true}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
        pauseOnMouseEnter: false,
      }}
      pagination={{
        clickable: true,
      }}
      className="overflow-hidden rounded-[32px] shadow-lift"
    >
      {banners.map((item) => (
        <SwiperSlide key={item.id}>
          <img
            src={resolveImageUrl(item.img)}
            alt={item.cat_name || "Banner"}
            loading="lazy"
            className="h-72 w-full object-cover sm:h-96"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
