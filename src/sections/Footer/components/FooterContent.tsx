import { FooterTop } from "@/sections/Footer/components/FooterTop";
import { FooterDivider } from "@/sections/Footer/components/FooterDivider";
import { FooterBottom } from "@/sections/Footer/components/FooterBottom";

export const FooterContent = () => {
  return (
    <div className="text-base items-start box-border caret-transparent gap-x-5 flex flex-col grow flex-wrap h-full justify-center leading-6 max-w-[min(100%,767px)] gap-y-5 w-full mx-auto py-[50px] md:text-lg md:[align-items:normal] md:flex-nowrap md:justify-normal md:leading-[26px] md:max-w-screen-xl md:py-20">
      <FooterTop />
      <FooterDivider />
      <FooterBottom />
    </div>
  );
};
