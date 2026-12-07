import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "./theme/ThemeProvider";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Analytics } from "@vercel/analytics/react";

// Blog pages pull in the markdown renderer, so keep them out of the home bundle.
const BlogIndex = lazy(() =>
  import("./pages/BlogIndex").then((m) => ({ default: m.BlogIndex })),
);
const Certifications = lazy(() =>
  import("./pages/Certifications").then((m) => ({
    default: m.Certifications,
  })),
);
const BlogPost = lazy(() =>
  import("./pages/BlogPost").then((m) => ({ default: m.BlogPost })),
);

function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <Router>
          <Suspense fallback={<div className="min-h-screen bg-canvas" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/blog" element={<BlogIndex />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/certifications" element={<Certifications />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </Router>
      </ThemeProvider>
      <Analytics />
    </HelmetProvider>
  );
}

export default App;
