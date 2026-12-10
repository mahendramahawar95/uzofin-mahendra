// import TopBar from "./TopBar";
import Navbar from "./Navbar";
// import styles from "./Header.module.css";

export default function Header() {
  return (
    <>
      <header
        className="fixed animate-header-entry top-0 z-50 w-full animate-fade-in-down bg-background-overlay backdrop-blur-[3px]"
        role="banner"
      >
        {/* <TopBar /> */}
        <Navbar />
      </header>
    </>
  );
}
