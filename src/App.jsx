import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { SiteProvider, useSite } from "./SiteContext";
import About from "./pages/About";
import CollectionDetail from "./pages/CollectionDetail";
import Collections from "./pages/Collections";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Home from "./pages/Home";
import Journal from "./pages/Journal";
import JournalPost from "./pages/JournalPost";

function Shell() {
  const { loading, error, site } = useSite();

  if (loading) {
    return (
      <div className="boot-screen">
        <img src="/images/logo-emblem.jpg" alt="" />
        <p>Meenatchi Cine Costumes and Makeovers</p>
      </div>
    );
  }

  if (error || !site) {
    return (
      <div className="boot-screen">
        <p>Could not reach the costume studio API.</p>
        <p>{error || "Start the Node server on port 5055, then run the React app."}</p>
      </div>
    );
  }

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/collections/:slug" element={<CollectionDetail />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/journal/:slug" element={<JournalPost />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SiteProvider>
        <Shell />
      </SiteProvider>
    </BrowserRouter>
  );
}
