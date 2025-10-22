import { useState } from "react";
import { ShoppingCart, User, ChevronDown } from "lucide-react";

export const NavbarInner = () => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="relative text-base items-start self-center bg-white box-border caret-transparent gap-x-2.5 flex justify-center leading-6 gap-y-2.5 w-full border border-neutral-500/30 pl-6 pr-2.5 py-2.5 rounded-none border-solid md:text-lg md:[align-items:normal] md:self-auto md:gap-x-5 md:justify-between md:leading-[26px] md:gap-y-5 md:rounded-md">
      <div className="relative text-base self-center box-border caret-transparent gap-x-2.5 leading-6 max-w-full order-[-99999] gap-y-2.5 text-center md:text-lg md:gap-x-5 md:leading-[26px] md:order-none md:gap-y-5 md:text-left">
        <div className="text-base box-border caret-transparent h-full leading-6 text-center mr-0 md:text-lg md:leading-[26px] md:text-left md:mr-5">
          <a
            href="https://aisite.10web.io/71/certainly-clever-moose/"
            className="text-sky-500 text-base box-border caret-transparent inline-block leading-6 text-center md:text-lg md:leading-[26px] md:text-left"
          >
            <img
              src="https://c.animaapp.com/mh1opgelNE6b2I/assets/logo_ti31uII2.svg"
              alt=""
              className="text-base box-border caret-transparent inline-block h-7 leading-6 max-w-full text-center w-full rounded-[0%] md:text-lg md:leading-[26px] md:text-left"
            />
          </a>
        </div>
      </div>
      <div className="relative text-base self-center box-border caret-transparent gap-x-2.5 leading-6 max-w-full order-[99999] gap-y-2.5 flex items-center md:text-lg md:self-auto md:gap-x-5 md:leading-[26px] md:gap-y-5">
        <div className="relative text-base self-center box-border caret-transparent gap-x-3 hidden leading-6 max-w-full min-h-0 gap-y-3 text-center md:flex md:text-lg md:self-auto md:leading-[26px] md:min-h-[auto] md:text-right md:mr-5">
          <a
            href="/account"
            className="text-sky-500 text-sm items-center box-border caret-transparent inline-flex gap-2 leading-5 text-center px-4 py-2 hover:text-sky-600"
          >
            <User className="w-5 h-5" />
            <span className="hidden md:inline">Account</span>
          </a>
          <a
            href="/cart"
            className="text-sky-500 text-sm items-center box-border caret-transparent inline-flex gap-2 leading-5 text-center px-4 py-2 hover:text-sky-600 relative"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="hidden md:inline">Cart</span>
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">0</span>
          </a>
        </div>
        <div className="text-base box-border caret-transparent flex flex-col h-full leading-6 mx-0 md:text-lg md:leading-[26px] md:mx-0">
          <nav className="text-sm box-border caret-transparent hidden leading-5 min-h-0 min-w-0 md:text-base md:flex md:leading-6 md:min-h-[auto] md:min-w-[auto]">
            <ul className="relative text-sm box-border caret-transparent flex flex-wrap leading-5 list-none min-h-0 min-w-0 z-[999] ml-0 pl-0 md:text-base md:leading-6 md:min-h-[auto] md:min-w-[auto] md:ml-auto">
              <li 
                className="relative text-sm box-border caret-transparent block leading-5 min-h-0 min-w-0 md:text-base md:leading-6 md:min-h-[auto] md:min-w-[auto]"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  className="relative text-sm items-center box-border caret-transparent flex justify-between leading-5 text-nowrap px-[18px] py-[13px] md:text-base md:leading-6 hover:text-sky-500 hover:border-sky-500 gap-1"
                >
                  Menu
                  <ChevronDown className="w-4 h-4" />
                </button>
                {servicesOpen && (
                  <div className="absolute top-full left-0 bg-white shadow-lg rounded-md mt-1 py-2 min-w-[200px] z-[1000]">
                    <a
                      href="https://aisite.10web.io/71/certainly-clever-moose/our-services/"
                      className="block px-4 py-2 text-sm hover:bg-gray-100 hover:text-sky-500"
                    >
                      Our Services
                    </a>
                    <a
                      href="https://aisite.10web.io/71/certainly-clever-moose/why-choose-us/"
                      className="block px-4 py-2 text-sm hover:bg-gray-100 hover:text-sky-500"
                    >
                      Why Choose Us
                    </a>
                    <a
                      href="https://aisite.10web.io/71/certainly-clever-moose/testimonials/"
                      className="block px-4 py-2 text-sm hover:bg-gray-100 hover:text-sky-500"
                    >
                      Testimonials
                    </a>
                    <a
                      href="https://aisite.10web.io/71/certainly-clever-moose/contact-us/"
                      className="block px-4 py-2 text-sm hover:bg-gray-100 hover:text-sky-500"
                    >
                      Contact Us
                    </a>
                  </div>
                )}
              </li>
            </ul>
          </nav>
          <div
            role="button"
            aria-label="Menu Toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-[22px] items-center box-border caret-transparent flex justify-center leading-6 min-h-[auto] min-w-[auto] ml-auto p-[5.5px] rounded-[3px] cursor-pointer md:hidden md:leading-[26px] md:min-h-0 md:min-w-0"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-6 h-6"
            >
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </div>
          <nav className={`absolute text-sm bg-white box-border caret-transparent leading-5 w-screen z-[9998] mt-0.5 rounded-xl left-0 top-[33px] shadow-lg md:text-base md:leading-6 md:rounded-none md:top-[37px] ${mobileMenuOpen ? 'block' : 'hidden'}`}>
            <ul className="relative text-sm box-border caret-transparent leading-5 list-none w-full z-[999] ml-0 pl-0 md:text-base md:leading-6 md:ml-auto">
              <li className="relative text-sm box-border caret-transparent block leading-5 md:text-base md:leading-6">
                <a
                  href="https://aisite.10web.io/71/certainly-clever-moose/our-services/"
                  className="relative text-sm items-center box-border caret-transparent flex justify-center leading-5 text-nowrap px-5 py-2.5 rounded-t-xl md:text-base md:leading-6 md:rounded-t-none hover:bg-gray-100"
                >
                  Our Services
                </a>
              </li>
              <li className="relative text-sm box-border caret-transparent block leading-5 md:text-base md:leading-6">
                <a
                  href="https://aisite.10web.io/71/certainly-clever-moose/why-choose-us/"
                  className="relative text-sm items-center box-border caret-transparent flex justify-center leading-5 text-nowrap px-5 py-2.5 md:text-base md:leading-6 hover:bg-gray-100"
                >
                  Why Choose Us
                </a>
              </li>
              <li className="relative text-sm box-border caret-transparent block leading-5 md:text-base md:leading-6">
                <a
                  href="https://aisite.10web.io/71/certainly-clever-moose/testimonials/"
                  className="relative text-sm items-center box-border caret-transparent flex justify-center leading-5 text-nowrap px-5 py-2.5 md:text-base md:leading-6 hover:bg-gray-100"
                >
                  Testimonials
                </a>
              </li>
              <li className="relative text-sm box-border caret-transparent block leading-5 md:text-base md:leading-6">
                <a
                  href="https://aisite.10web.io/71/certainly-clever-moose/contact-us/"
                  className="relative text-sm items-center box-border caret-transparent flex justify-center leading-5 text-nowrap px-5 py-2.5 rounded-b-xl md:text-base md:leading-6 md:rounded-b-none hover:bg-gray-100"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
};
