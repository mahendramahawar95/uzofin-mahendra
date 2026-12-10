import Logo from "./Logo";
import DesktopNavigation from "./DesktopNavigation";
import HeaderActions from "./HeaderActions";

export default function Navbar() {
  return (
    <nav
      className=" bg-transparent py-sm flex justify-between items-center"
      aria-label="Main Navigation"
    >
      <div className="container">
        <div className="flex items-center justify-between">
          <Logo />
          <DesktopNavigation />
          <HeaderActions />
        </div>
      </div>
    </nav>
  );
}
