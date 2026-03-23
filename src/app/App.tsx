import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './HomePage';
import AboutPage from './AboutPage';
import ServicesPage from './ServicesPage';
import PMUServicesPage from './PMUServicesPage';
import BlogPage from './BlogPage';
import PMUSchoolPage from './PMUSchoolPage';
import ContactPage from './ContactPage';

// Main App Router Component
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/permanent-makeup" element={<PMUServicesPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/pmu-school" element={<PMUSchoolPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </Router>
  );
}