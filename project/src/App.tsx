import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BlogPost from './components/BlogPost';
import BlogAdmin from './components/BlogAdmin';
import HireMe from './components/HireMe';

function HomePage() {
  return (
    <>
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Services />
      <Projects />
      <Testimonials />
      <Blog />
      <Contact />
      <Footer />
    </>
  );
}

function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  return (
    <>
      <BlogPost slug={slug || ''} />
      <Footer />
    </>
  );
}

function HireMePage() {
  return (
    <>
      <HireMe />
      <Footer />
    </>
  );
}

function App() {
  const basename = import.meta.env.MODE === 'production' ? '/GTportfolio' : '/';

  return (
    <BrowserRouter basename={basename}>
      <div className="min-h-screen bg-white">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/hire-me" element={<HireMePage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/blog-admin" element={<BlogAdmin />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
