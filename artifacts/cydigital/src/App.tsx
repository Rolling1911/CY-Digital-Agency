import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { lazy, Suspense, useEffect } from "react";
import { LazyMotion, domAnimation } from "framer-motion";

import Snowfall from "@/components/Snowfall";

import { LanguageProvider, useLanguage } from "@/contexts/LanguageContext";
import { getPathLanguage } from "@/lib/languageRoutes";
import Home from "@/pages/Home";
const ServicesPage = lazy(() => import("@/pages/ServicesPage"));
const PackagesPage = lazy(() => import("@/pages/PackagesPage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const WebDesignPage = lazy(() => import("@/pages/WebDesignPage"));
const LarnacaWebDesignPage = lazy(() => import("@/pages/LarnacaWebDesignPage"));
const NicosiaWebDesignPage = lazy(() => import("@/pages/NicosiaWebDesignPage"));
const LimassolWebDesignPage = lazy(() => import("@/pages/LimassolWebDesignPage"));
const PaphosWebDesignPage = lazy(() => import("@/pages/PaphosWebDesignPage"));
const FamagustaWebDesignPage = lazy(() => import("@/pages/FamagustaWebDesignPage"));
const SocialMediaPage = lazy(() => import("@/pages/SocialMediaPage"));
const GraphicDesignPage = lazy(() => import("@/pages/GraphicDesignPage"));
const ContentCreationPage = lazy(() => import("@/pages/ContentCreationPage"));
const BlogPage = lazy(() => import("@/pages/BlogPage"));
const BlogArticlePage = lazy(() => import("@/pages/BlogArticlePage"));
import NotFound from "@/pages/not-found";


function LanguageRouteSync() {
  const [location] = useLocation();
  const { setLanguage } = useLanguage();

  useEffect(() => {
    setLanguage(getPathLanguage(location));
  }, [location]);

  return null;
}

function Router() {
  return (
    <>
      <LanguageRouteSync />
      <Suspense
        fallback={
          <div
            data-route-loading="true"
            role="status"
            aria-label="Loading"
            className="flex min-h-screen items-center justify-center bg-[#F7F5EF]"
          >
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#3155F5]/20 border-t-[#3155F5]" />
          </div>
        }
      >
        <Switch>
        <Route path="/" component={Home} />
        <Route path="/en" component={Home} />

        <Route path="/ypiresies" component={ServicesPage} />
        <Route path="/en/services" component={ServicesPage} />

        <Route path="/ypiresies/kataskevi-istoselidas" component={WebDesignPage} />
        <Route path="/en/services/website-development" component={WebDesignPage} />

        <Route path="/kataskevi-istoselidon-larnaka" component={LarnacaWebDesignPage} />
        <Route path="/en/web-design-larnaca" component={LarnacaWebDesignPage} />
        <Route path="/kataskevi-istoselidon-lefkosia" component={NicosiaWebDesignPage} />
        <Route path="/en/web-design-nicosia" component={NicosiaWebDesignPage} />

        <Route path="/kataskevi-istoselidon-lemesos" component={LimassolWebDesignPage} />
        <Route path="/en/web-design-limassol" component={LimassolWebDesignPage} />
        <Route path="/kataskevi-istoselidon-pafos" component={PaphosWebDesignPage} />
        <Route path="/en/web-design-paphos" component={PaphosWebDesignPage} />
        <Route path="/kataskevi-istoselidon-ammochostos" component={FamagustaWebDesignPage} />
        <Route path="/en/web-design-famagusta" component={FamagustaWebDesignPage} />

        <Route path="/ypiresies/social-media" component={SocialMediaPage} />
        <Route path="/en/services/social-media" component={SocialMediaPage} />

        <Route path="/ypiresies/grafistika" component={GraphicDesignPage} />
        <Route path="/en/services/graphic-design" component={GraphicDesignPage} />

        <Route path="/ypiresies/dimioyrgia-periekhomenou" component={ContentCreationPage} />
        <Route path="/en/services/content-creation" component={ContentCreationPage} />

        <Route path="/paketa" component={PackagesPage} />
        <Route path="/en/packages" component={PackagesPage} />

        <Route path="/giati-emas" component={AboutPage} />
        <Route path="/en/about" component={AboutPage} />

        <Route path="/epikoinonia" component={ContactPage} />
        <Route path="/en/contact" component={ContactPage} />

        <Route path="/blog" component={BlogPage} />
        <Route path="/en/blog" component={BlogPage} />
        <Route path="/blog/:slug" component={BlogArticlePage} />
        <Route path="/en/blog/:slug" component={BlogArticlePage} />
        <Route component={NotFound} />
      </Switch>
      </Suspense>
    </>
  );
}

function App() {
  return (
    <LanguageProvider>
      <LazyMotion features={domAnimation} strict>
      <Snowfall />

          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>


      </LazyMotion>
    </LanguageProvider>
  );
}

export default App;
