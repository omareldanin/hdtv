import Image from "next/image";
import { useLocale } from "next-intl";

interface HeroSectionProps {
  title: string;
  imageSrc: string;
  imageAlt: string;
}

export default function HeroSection({
  title,
  imageSrc,
  imageAlt,
}: HeroSectionProps) {
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <div className="section-1 w-[90%] mx-auto h-[500px] relative">
      <div
        className={`flex justify-between p-10 items-center mx-auto ${
          isRTL ? "flex-row" : "flex-row-reverse"
        }`}
      >
        <div className="w-[55%] lg:block hidden">
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={550}
            height={350}
            className="w-full relative "
          />
        </div>
        <div className="lg:w-[40%] md:w-[60%] w-[90%] mx-auto p-10">
          <div className="border-[6px] border-[#066B87] relative rounded-full p-5 py-10">
            <div className="absolute size-full left-0 block -bottom-5">
              <p className="text-[#066B87] font-bold text-[28px] xl:text-[40px] absolute w-full top-0 left-0 py-5 bg-[#D7B13A] rounded-full text-center">
                {title}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`md:grid hidden grid-cols-4 grid-rows-3 gap-3.5 absolute lg:top-96 top-20 ${
          isRTL ? "right-10" : "left-10"
        } w-[80px] h-[56px]`}
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="w-[10px] h-[10px] bg-[#FA851F] rounded-full place-self-center"
          ></div>
        ))}
      </div>

      <div
        className={`lg:grid hidden grid-cols-4 grid-rows-3 gap-3.5 absolute top-1/2 ${
          isRTL ? "left-10" : "right-10"
        } w-[80px] h-[56px]`}
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="w-[10px] h-[10px] bg-[#FA851F] rounded-full place-self-center"
          ></div>
        ))}
      </div>

      <Image
        src="/images/shape.png"
        alt="Shape"
        width={150}
        height={97}
        className={`absolute lg:top-12 -top-10 ${
          isRTL ? "right-60" : "left-60"
        } hidden md:block`}
      />
      <Image
        src="/images/shape.png"
        alt="Shape"
        width={55}
        height={55}
        className={`absolute top-20 ${
          isRTL ? "left-20" : "right-20"
        } hidden lg:block`}
      />
      <Image
        src="/images/shape blue.png"
        alt="Blue Shape"
        width={100}
        height={100}
        className={`absolute bottom-10 bg-blend-color hidden md:block ${
          isRTL ? "left-10" : "right-10"
        }`}
      />
      <Image
        src="/images/shape blue.png"
        alt="Blue Shape"
        width={100}
        height={100}
        className={`absolute bottom-10 bg-blend-color hidden lg:block ${
          isRTL ? "right-44" : "left-44"
        }`}
      />
    </div>
  );
}
