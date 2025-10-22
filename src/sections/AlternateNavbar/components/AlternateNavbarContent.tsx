import { AlternateNavbarLogo } from "@/sections/AlternateNavbar/components/AlternateNavbarLogo";
import { AlternateNavbarMenu } from "@/sections/AlternateNavbar/components/AlternateNavbarMenu";
import { AlternateNavbarButtons } from "@/sections/AlternateNavbar/components/AlternateNavbarButtons";

export const AlternateNavbarContent = () => {
  return (
    <div className="static bg-transparent box-content caret-black gap-x-[normal] block justify-normal min-h-0 gap-y-[normal] w-auto p-0 rounded-none md:relative md:aspect-auto md:bg-white md:box-border md:caret-transparent md:gap-x-5 md:flex md:justify-between md:min-h-[auto] md:overscroll-x-auto md:overscroll-y-auto md:gap-y-5 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:border md:border-neutral-500/30 md:[mask-position:0%] md:bg-left-top md:pl-6 md:pr-2.5 md:py-2.5 md:scroll-m-0 md:scroll-p-[auto] md:rounded-md md:border-solid">
      <AlternateNavbarLogo />
      <AlternateNavbarMenu />
      <AlternateNavbarButtons />
    </div>
  );
};
