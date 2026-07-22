import "./Hero.css";

import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Pagination,EffectFade } from "swiper/modules"

import "swiper/css"
import "swiper/css/pagination"
import "swiper/css/effect-fade"

const slides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=2000",
    title: "Beautiful Gardens",
    subtitle: "Professional Landscaping Services",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=2000",
    title: "Green Outdoor Spaces",
    subtitle: "Creative Garden Design",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1460533893735-45cea2212645?q=80&w=2000",
    title: "Nature Meets Luxury",
    subtitle: "Transform Your Backyard",
  },
];

const Hero = () => {
  return (
    <section className="hero">

      <Swiper
        modules={[Autoplay, Pagination,EffectFade]}
        effect="fade"
        loop={true}
        speed={1200}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        className="heroSwiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="hero-slide"
              style={{
                backgroundImage: `url(${slide.image})`,
              }}
            >
              <div className="overlay">

                <div className="hero-content">

                  <span>{slide.subtitle}</span>

                  <h1>{slide.title}</h1>

                  <p>
                    We design and maintain beautiful landscapes that
                    bring nature closer to your home.
                  </p>

                  <div className="hero-btns">
                    <button className="green-btn">
                      Explore More
                    </button>

                    <button className="white-btn">
                      Contact Us
                    </button>
                  </div>

                </div>

              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Hero