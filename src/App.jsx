import { BrowserRouter, Route, Routes } from "react-router-dom";
import { StoreProvider } from "./lib/store";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Compare from "./pages/Compare";
import NotFound from "./pages/NotFound";
import { Software, Categories, Category, Industries, Industry, AlternativesIndex, AlternativesFor, Saved } from "./pages/Browse";
import { Vendors, VendorPricing, VendorRegister, ClaimListing, VendorResources, SuccessStories } from "./pages/Vendors";
import { Reviews, Guides, Guide, About, Contact } from "./pages/Content";
import { Privacy, Terms, RefundPolicy, ReviewGuidelines } from "./pages/Legal";

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="software" element={<Software preset="all" />} />
            <Route path="software/trending" element={<Software preset="trending" />} />
            <Route path="software/new" element={<Software preset="new" />} />
            <Route path="software/free" element={<Software preset="free" />} />
            <Route path="software/:slug" element={<Product />} />
            <Route path="categories" element={<Categories />} />
            <Route path="categories/:slug" element={<Category />} />
            <Route path="industries" element={<Industries />} />
            <Route path="industries/:slug" element={<Industry />} />
            <Route path="compare" element={<Compare />} />
            <Route path="alternatives" element={<AlternativesIndex />} />
            <Route path="alternatives/:slug" element={<AlternativesFor />} />
            <Route path="reviews" element={<Reviews />} />
            <Route path="guides" element={<Guides />} />
            <Route path="guides/:slug" element={<Guide />} />
            <Route path="saved" element={<Saved />} />
            <Route path="vendors" element={<Vendors />} />
            <Route path="vendors/pricing" element={<VendorPricing />} />
            <Route path="vendors/register" element={<VendorRegister />} />
            <Route path="vendors/claim-listing" element={<ClaimListing />} />
            <Route path="vendors/resources" element={<VendorResources />} />
            <Route path="vendors/success-stories" element={<SuccessStories />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="terms" element={<Terms />} />
            <Route path="refund-policy" element={<RefundPolicy />} />
            <Route path="review-guidelines" element={<ReviewGuidelines />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  );
}
