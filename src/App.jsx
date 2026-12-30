import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import ChatWidget from "./components/ChatWidget";
import ContactFooter from "./components/ContactFooter";
import MobileNav from "./components/MobileNav";
import NavBar from "./components/NavBar";
import useReveal from "./hooks/useReveal";
import { ChatProvider } from "./chat/ChatContext";
import Home from "./views/home";
import Work from "./views/work";

export default function App() {
  const { pathname, hash, key } = useLocation();

  useReveal(pathname === "/work" ? "/work" : "/");

  // /contact y los enlaces con # bajan a su sección; el resto empieza arriba
  useEffect(() => {
    const id = pathname === "/contact" ? "contact" : hash.slice(1);
    const target = id && document.getElementById(id);
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);

  return (
    <ChatProvider>
      <NavBar />
      <MobileNav />

      <main>
        <Routes>
          <Route path="/work" element={<Work />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <ContactFooter />
      <ChatWidget />
    </ChatProvider>
  );
}
