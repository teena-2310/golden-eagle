import { FooterContent } from "@/sections/Footer/components/FooterContent";

export const FooterContainer = () => {
  return (
    <div className="relative text-base self-center bg-neutral-700 box-border caret-transparent flex flex-col leading-6 max-w-full w-full mx-auto px-[15px] md:text-lg md:self-auto md:leading-[26px] md:px-0">
      <FooterContent />
    </div>
  );
};
