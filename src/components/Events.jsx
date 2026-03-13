import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaInfoCircle,
} from "react-icons/fa";
import { useEvents } from "../hooks/useEvents";

import "swiper/css";
import "swiper/css/pagination";

const Events = () => {
  const { events, loading } = useEvents();

  return (
    <div className="flex flex-col pt-24 justify-center items-center min-h-screen bg-slate-50 px-4 pb-20">
      <div className="text-center mb-12">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Upcoming Events
        </h1>
        <p className="mt-2 text-slate-600 text-sm max-w-xl mx-auto">
          Explore our latest academic and cultural gatherings
        </p>
      </div>

      <div className="w-full max-w-7xl relative">
        {loading ? (
          <div className="py-24 text-center">
            <div className="w-16 h-16 bg-slate-200 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse">
              <FaCalendarAlt className="text-slate-400 text-2xl" />
            </div>
            <p className="text-sm text-slate-500 font-medium">Loading events...</p>
          </div>
        ) : events.length > 0 ? (
          <Swiper
            slidesPerView={4}
            spaceBetween={24}
            loop={events.length > 4}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            modules={[Pagination, Autoplay]}
            breakpoints={{
              320: { slidesPerView: 1, spaceBetween: 16 },
              480: { slidesPerView: 2, spaceBetween: 16 },
              768: { slidesPerView: 3, spaceBetween: 24 },
              1024: { slidesPerView: 4, spaceBetween: 24 },
            }}
            className="events-swiper !pb-16"
          >
            {events.map((event) => (
              <SwiperSlide key={event.id}>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-lg shadow-slate-200/50 overflow-hidden group hover:shadow-xl hover:shadow-slate-200/60 hover:-translate-y-1 transition-all duration-300 h-[420px] flex flex-col">
                  <div className="h-44 sm:h-48 overflow-hidden relative">
                    {event.img ? (
                      <img
                        src={event.img}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#163201] to-[#1a4d14] flex items-center justify-center">
                        <FaCalendarAlt className="text-white/30 text-5xl" />
                      </div>
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/95 backdrop-blur text-slate-800 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm">
                        {event.date}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-base font-semibold text-slate-900 mb-3 line-clamp-1 group-hover:text-[#163201] transition-colors">
                      {event.title}
                    </h3>
                    <div className="space-y-2 text-sm text-slate-600 mb-4">
                      <p className="flex items-center gap-2">
                        <FaClock className="text-[#163201] text-sm flex-shrink-0" />
                        <span>{event.time}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <FaMapMarkerAlt className="text-rose-500 text-sm flex-shrink-0" />
                        <span className="line-clamp-1">{event.venue}</span>
                      </p>
                    </div>
                    <div className="mt-auto pt-4 border-t border-slate-100 flex items-start gap-3">
                      <FaInfoCircle className="text-slate-300 mt-0.5 flex-shrink-0 text-sm" />
                      <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">
                        {event.description}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className="py-24 text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FaCalendarAlt className="text-slate-300 text-3xl" />
            </div>
            <p className="text-sm text-slate-500 font-medium">No upcoming events scheduled</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;
