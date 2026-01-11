"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Image from "next/image";
// useRef
import { Suspense, useRef, useState } from "react";
import EventCard from "../event-card/Event-card";
import { EventItem } from "@/lib/types";

const Events = ({ events }: { events: EventItem[] }) => {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  //swiper ref
  const swiperRef = useRef<any>(null);

  //handle card click
  const handleCardClick = (cardId: number | null) => {
    setActiveCard(cardId);
    const swiper = swiperRef.current?.swiper;
    if (swiper) {
      if (cardId !== null) {
        swiper.autoplay.pause();
      } else {
        swiper.autoplay.resume();
      }
    }
  };

  return (
    <Suspense
      fallback={
        <div className="mx-auto w-24 h-24 flex items-center justify-center my-24">
          <Image
            src="/assets/loader/madbars.gif"
            alt="Loading..."
            width={100}
            height={100}
            unoptimized
          />
        </div>
      }
    >
      <section className="px-4 max-w-[708px] lg:max-w-[1440px] mx-auto">
        <Swiper
          // ref
          ref={swiperRef}
          modules={[Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          slidesPerGroup={1}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: true,
          }}
          pagination={{ clickable: true, type: "bullets" }}
          breakpoints={{
            1024: {
              slidesPerView: 2,
              slidesPerGroup: 2,
            },
          }}
        >
          {events?.map((event) => (
            <SwiperSlide key={event.id} className="pb-16">
              {/* setActiveCard = handleCardClick */}
              <EventCard event={event} activeCard={activeCard} setActiveCard={handleCardClick} />
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </Suspense>
  );
};

export default Events;
