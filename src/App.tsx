import { Navbar } from "@/sections/Navbar";
import { MainContent } from "@/sections/MainContent";
import { Footer } from "@/sections/Footer";


export const App = () => {
  return (
    <body className="text-black text-base not-italic normal-nums font-normal accent-auto bg-white box-border caret-transparent flex flex-col h-full tracking-[normal] leading-6 list-outside list-disc pointer-events-auto text-start indent-[0px] normal-case visible border-separate font-montserrat md:text-lg md:leading-[26px]">
      <Navbar />
      <MainContent />
      <Footer />
      <img className="text-base aspect-[auto_1_/_1] box-border caret-transparent hidden leading-6 max-w-full w-px rounded-bl rounded-br rounded-tl rounded-tr md:text-lg md:leading-[26px]" />
      <img className="text-base aspect-[auto_1_/_1] box-border caret-transparent hidden leading-6 max-w-full w-px rounded-bl rounded-br rounded-tl rounded-tr md:text-lg md:leading-[26px]" />
      <img className="text-base aspect-[auto_1_/_1] box-border caret-transparent hidden leading-6 max-w-full w-px rounded-bl rounded-br rounded-tl rounded-tr md:text-lg md:leading-[26px]" />
      <img className="text-base aspect-[auto_1_/_1] box-border caret-transparent hidden leading-6 max-w-full w-px rounded-bl rounded-br rounded-tl rounded-tr md:text-lg md:leading-[26px]" />
    </body>
  );
};
