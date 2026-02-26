import { useEffect, useState } from "react";
import "react-day-picker/dist/style.css";
import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import Navbar from "./Pages/Share/Navbar";
import Home from "./Pages/Home/Home";
import Header from "./Pages/Share/Header";
import Footer from "./Pages/Share/Footer";
import About from "./Pages/About/About";

function App() {
  const [showHeader, setShowHeader] = useState(true);
  const [isSticky, setIsSticky] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // ===== At Top =====
      if (currentScrollY <= 10) {
        setShowHeader(true);
        setIsSticky(false);
      }
      // ===== Scroll Down =====
      else if (currentScrollY > lastScrollY) {
        setShowHeader(false);
        setIsSticky(true);
      }
      // ===== Scroll Up =====
      else {
        setShowHeader(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <div className="font-robot">

      {/* ================= HEADER ================= */}
      <div
        className={`transition-all duration-500 ease-in-out
        ${showHeader ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}
        `}
      >
        <Header />
      </div>

      {/* ================= NAVBAR ================= */}
      <div
        className={`w-full z-50 transition-all duration-500 ease-in-out
        ${
          isSticky
            ? "fixed top-0 shadow-xl bg-white/90 backdrop-blur-md duration-500 "
            : "relative"
        }
        `}
      >
        <Navbar cart={cart} />
      </div>

      {/* Spacer when navbar becomes fixed */}
      {isSticky && <div className="h-16"></div>}

      {/* ================= ROUTES ================= */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/footer" element={<Footer />} />
      </Routes>
<Footer/>
      <ToastContainer />
    </div>
  );
}

export default App;













// import { useEffect, useState } from "react";
// import "react-day-picker/dist/style.css";
// import { Route, Routes } from "react-router-dom";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import "./App.css";
// import Navbar from "./Pages/Share/Navbar";
// import Home from "./Pages/Home/Home";
// import Header from "./Pages/Share/Header";
// import Footer from "./Pages/Share/Footer";

// function App() {
//   const [showHeader, setShowHeader] = useState(true);
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [lastScrollY, setLastScrollY] = useState(0);
//   const [cart, setCart] = useState([]);

//   useEffect(() => {
//     const handleScroll = () => {
//       const currentScrollY = window.scrollY;

//       // If at top
//       if (currentScrollY === 0) {
//         setShowHeader(true);
//         setIsScrolled(false);
//       } 
//       // If scrolling down
//       else if (currentScrollY > lastScrollY) {
//         setShowHeader(false);
//         setIsScrolled(true);
//       } 
//       // If scrolling up
//       else {
//         setShowHeader(true);
//       }

//       setLastScrollY(currentScrollY);
//     };

//     window.addEventListener("scroll", handleScroll);

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, [lastScrollY]);

//   return (
//     <div className="font-robot">
      
//       {/* ================= HEADER ================= */}
//       <div
//         className={`w-full transition-all duration-1000 ease-in-out
//         ${showHeader ? "translate-y-0 opacity-400 duration-500 " : "-translate-y-full opacity-0"}
//         `}
//       >
//         <Header />
//       </div>

//       {/* ================= NAVBAR ================= */}
//       <div
//         className={`w-full z-50  translate-all duration-500 ease-in-out
//         ${isScrolled ? "fixed top-0 shadow-lg bg-white/95 backdrop-blur-md duration-500  " : ""}
//         `}
//           style={{
//     animation: isScrolled ? "bounce 0.8s ease" : "none",
//     animationIterationCount: 1,
//   }}
//       >
//         <Navbar cart={cart} />
//       </div>

//       {/* Spacer to prevent content jump when navbar becomes fixed */}
//       {isScrolled && <div className="h-16"></div>}

//       {/* ================= ROUTES ================= */}
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/home" element={<Home />} />
//         <Route path="/footer" element={<Footer />} />
//       </Routes>

//       <ToastContainer />
//     </div>
//   );
// }

// export default App;
