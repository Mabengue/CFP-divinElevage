import React from 'react';
import Home from './Home';
import About from './About';
import Training from './Training';
import Products from './Products';
import Gallery from './Gallery';
import Contact from './Contact';
import { Layout } from '../components/Layout';

export default function LandingPage() {
  return (
    <Layout>
      <div id="home">
        <Home />
      </div>
      <div id="a-propos">
        <About />
      </div>
      <div id="formation">
        <Training />
      </div>
      <div id="produits">
        <Products />
      </div>
      <div id="galerie">
        <Gallery />
      </div>
      <div id="contact">
        <Contact />
      </div>
    </Layout>
  );
}
