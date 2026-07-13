import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Home from "@/pages/Home";
import Productos from "@/pages/Productos";
import CategoryPage from "@/pages/CategoryPage";
import ProductDetail from "@/pages/ProductDetail";
import TrabajosEspeciales from "@/pages/TrabajosEspeciales";
import Nosotros from "@/pages/Nosotros";
import Contacto from "@/pages/Contacto";
import NotFound from "@/pages/not-found";

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function Router() {
  return (
    <div style={{ backgroundColor: "#0a0a0a", minHeight: "100vh" }}>
      <ScrollToTop />
      <Navbar />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/productos" component={Productos} />
        <Route path="/categoria/trabajos-especiales" component={TrabajosEspeciales} />
        <Route path="/categoria/:slug/:sub" component={CategoryPage} />
        <Route path="/categoria/:slug" component={CategoryPage} />
        <Route path="/producto/:id" component={ProductDetail} />
        <Route path="/nosotros" component={Nosotros} />
        <Route path="/contacto" component={Contacto} />
        <Route component={NotFound} />
      </Switch>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Router />
    </WouterRouter>
  );
}

export default App;
