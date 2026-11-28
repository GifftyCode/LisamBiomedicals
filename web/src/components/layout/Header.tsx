import { AccountMenu } from "./AccountMenu";
import { CartButton } from "./CartButton";
import { Logo } from "./Logo";
import { MainNav } from "./MainNav";
import { MobileMenu } from "./MobileMenu";
import { SearchForm } from "./SearchForm";

export function Header() {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line/70 bg-white lg:relative lg:z-40 lg:border-0 lg:bg-white">
        <div className="container-site flex items-center justify-between gap-4 py-3 lg:gap-[30px] lg:pb-2 lg:pt-5">
          <Logo />

          <div className="hidden flex-1 justify-end md:flex">
            <SearchForm className="w-full max-w-[369px]" />
          </div>

          <div className="flex items-center gap-2 sm:gap-3 lg:gap-[30px]">
            <div className="hidden lg:block">
              <AccountMenu />
            </div>
            <div className="hidden sm:block">
              <CartButton />
            </div>
            <div className="sm:hidden">
              <CartButton compact />
            </div>
            <MobileMenu />
          </div>
        </div>
      </header>

      {/* Desktop navigation bar stays pinned while scrolling */}
      <div className="sticky top-0 z-30 hidden bg-white/90 py-3 backdrop-blur lg:block">
        <div className="container-site">
          <MainNav />
        </div>
      </div>
    </>
  );
}
