"use client";
import { aboutCarouselData } from "@/src/constant/about.constant";
import Image from "next/image";
import { useEffect, useState } from "react";

const AboutCarousel = () => {
  const [currentSlider, setCurrentSlider] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(
      () =>
        setCurrentSlider(
          currentSlider === aboutCarouselData.length - 1 ? 0 : currentSlider + 1
        ),
      6000
    );
    return () => clearInterval(intervalId);
  }, [currentSlider]);

  return (
    <div className="mx-auto w-full">
      <div className="relative h-[26rem] w-full overflow-hidden rounded-4xl shadow-leaf-lg md:h-[32rem]">
        {aboutCarouselData.map((slide, index) => {
          const { img, title, des } = slide;
          const isActive = index === currentSlider;
          return (
            <div
              className={`${
                isActive ? "visible opacity-100" : "invisible opacity-0"
              } absolute inset-0 duration-700 ease-out`}
              key={`index_${index}`}
              aria-hidden={!isActive}
            >
              <Image
                src={img}
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                alt={title}
                className={`object-cover duration-[1200ms] ease-out ${
                  isActive ? "scale-100" : "scale-105"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-common-950/90 via-common-900/50 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 pb-14 sm:p-10 sm:pb-16 lg:p-14 lg:pb-16">
                <div className="max-w-3xl overflow-hidden">
                  <h2
                    className={`${
                      isActive ? "translate-y-0" : "translate-y-12"
                    } text-3xl font-semibold text-white duration-700 ease-out sm:text-4xl`}
                  >
                    {title}
                  </h2>
                </div>
                <div className="mt-3 max-w-3xl overflow-hidden">
                  <p
                    className={`${
                      isActive ? "translate-y-0" : "-translate-y-12"
                    } text-sm leading-relaxed text-common-50/90 duration-700 ease-out md:text-base`}
                  >
                    {des}
                  </p>
                </div>
              </div>
            </div>
          );
        })}

        {/* slide dots */}
        <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2 sm:left-10 sm:translate-x-0 lg:left-14">
          {aboutCarouselData.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => setCurrentSlider(index)}
              aria-label={`Show slide: ${slide.title}`}
              aria-current={index === currentSlider}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlider ? "w-8 bg-leaf-300" : "w-2 bg-white/60 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutCarousel;
