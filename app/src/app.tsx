import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import HomePage from "@/pages/home";
import TripsPage from "@/pages/trips";
import TripPage from "@/pages/trip";
import ServicesPage from "@/pages/services";
import BookPage from "@/pages/book";
import AboutPage from "@/pages/about";
import GalleryPage from "@/pages/gallery";
import FeedbackPage from "@/pages/feedback";
import NotFoundPage from "@/pages/not-found";

/** Scroll to top on every route change (mobile scrolls an inner container). */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    // Wait a frame so the new page has rendered before scrolling.
    requestAnimationFrame(() => {
      const target = hash ? document.getElementById(hash.slice(1)) : null;
      if (target) {
        target.scrollIntoView();
        return;
      }
      window.scrollTo(0, 0);
      document.querySelector("main")?.scrollTo(0, 0);
    });
  }, [pathname, hash]);
  return null;
}

/** Old URLs that may already be shared or indexed, pointed at their new home. */
const REDIRECTS: Record<string, string> = {
  "/adventures": "/trips",
  "/city-tours": "/services#guides",
  "/stay": "/services#stays",
  "/contact": "/book",
  "/signin": "/book",
  "/get-started": "/book",
};

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/trips" element={<TripsPage />} />
        <Route path="/trips/:id" element={<TripPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/book" element={<BookPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/feedback" element={<FeedbackPage />} />
        {Object.entries(REDIRECTS).map(([from, to]) => (
          <Route key={from} path={from} element={<Navigate to={to} replace />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
