import { AlternateNavbarContainer } from "@/sections/AlternateNavbar/components/AlternateNavbarContainer";

export const AlternateNavbar = () => {
  return (
    <div className="static text-base box-content caret-black block flex-row leading-[normal] max-w-none visible w-auto mx-0 px-0 md:relative md:text-lg md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:leading-[26px] md:max-w-full md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:invisible md:w-full md:[mask-position:0%] md:bg-left-top md:mx-auto md:px-8 md:scroll-m-0 md:scroll-p-[auto]">
      <AlternateNavbarContainer />
    </div>
  );
};
