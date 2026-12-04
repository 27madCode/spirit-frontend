import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ScrollManager } from "@/components/routing/ScrollManager";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyWhatsApp } from "@/components/layout/StickyWhatsApp";
import { useLenis } from "@/hooks/useLenis";
import { ROUTES } from "@/constants/routes";

const HomePage = lazy(() => import("@/pages/HomePage"));
const ServicePage = lazy(() => import("@/pages/ServicePage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const WorksPage = lazy(() => import("@/pages/WorksPage"));

function PageFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center text-steel">
      جاري التحميل…
    </div>
  );
}

export default function App() {
  useLenis();

  return (
    <div className="grain min-h-screen bg-ink" dir="rtl">
      <BrowserRouter>
        <ScrollManager />
        <Header />
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path={ROUTES.home} element={<HomePage />} />
            <Route path="/services/:slug" element={<ServicePage />} />
            <Route path={ROUTES.about} element={<AboutPage />} />
            <Route path={ROUTES.contact} element={<ContactPage />} />
            <Route path={ROUTES.works} element={<WorksPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
        <Footer />
        <StickyWhatsApp />
      </BrowserRouter>
    </div>
  );
}