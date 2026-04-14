/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LanguageProvider } from './context/LanguageContext';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { Residential } from './pages/Residential';
import { Commercial } from './pages/Commercial';
import { Projects } from './pages/Projects';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { WhatsAppButton } from './components/WhatsAppButton';
import { ChatBubble } from './components/ChatBubble';
import { FomoNotification } from './components/FomoNotification';
import { ExitIntentPopup } from './components/ExitIntentPopup';
import { MobileCtaBar } from './components/MobileCtaBar';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

import { HelmetProvider } from 'react-helmet-async';

export default function App() {
  return (
    <HelmetProvider>
      <LanguageProvider>
        <Router>
          <ScrollToTop />
          <div className="flex flex-col min-h-screen">
            <Header />
            <main id="main" className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<Services />} />
                <Route path="/residential" element={<Residential />} />
                <Route path="/commercial" element={<Commercial />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </main>
            <Footer />
            
            {/* Global UI Elements */}
            <WhatsAppButton />
            <ChatBubble />
            <FomoNotification />
            <ExitIntentPopup />
            <MobileCtaBar />
          </div>
        </Router>
      </LanguageProvider>
    </HelmetProvider>
  );
}
