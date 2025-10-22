import { NavbarContent } from "@/sections/Navbar/components/NavbarContent";

export const NavbarContainer = () => {
  return (
    <div className="fixed text-base self-center box-border caret-transparent flex flex-col leading-6 max-w-full w-screen z-[100] mx-auto px-0 top-0 md:text-lg md:self-auto md:leading-[26px] md:px-8">
      <NavbarContent />
    </div>
  );
};
