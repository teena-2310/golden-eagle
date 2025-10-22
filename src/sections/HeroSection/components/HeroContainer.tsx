import { HeroRow } from "@/sections/HeroSection/components/HeroRow";

export const HeroContainer = () => {
  return (
    <div className="relative text-base box-border caret-transparent flex flex-wrap leading-6 mx-auto md:text-lg md:flex-nowrap md:leading-[26px]">
      <HeroRow />
    </div>
  );
};
