import { AlternateNavbarContent } from "@/sections/AlternateNavbar/components/AlternateNavbarContent";

export const AlternateNavbarContainer = () => {
  return (
    <div className="[align-items:normal] box-content caret-black gap-x-[normal] block grow-0 h-auto justify-normal max-w-none min-h-0 min-w-0 gap-y-[normal] w-auto mx-0 py-0 md:items-center md:aspect-auto md:box-border md:caret-transparent md:gap-x-5 md:flex md:grow md:h-full md:justify-center md:max-w-[1320px] md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:gap-y-5 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:mx-auto md:py-6 md:scroll-m-0 md:scroll-p-[auto]">
      <AlternateNavbarContent />
    </div>
  );
};
