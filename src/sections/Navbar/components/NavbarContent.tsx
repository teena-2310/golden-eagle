import { NavbarInner } from "@/sections/Navbar/components/NavbarInner";

export const NavbarContent = () => {
  return (
    <div className="text-base items-start box-border caret-transparent gap-x-2.5 flex grow h-full justify-center leading-6 max-w-[min(100%,767px)] gap-y-2.5 w-full mx-auto py-0 md:text-lg md:items-center md:gap-x-5 md:leading-[26px] md:max-w-[1320px] md:gap-y-5 md:py-6">
      <NavbarInner />
    </div>
  );
};
