import { ShapeDefinitions } from './components/Patterns';
import Checkout from './pages/Checkout';
import { currentPage } from './sitePath';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { Header, Footer } from './components/Layout';
import HomePage from './pages/HomePage';
import Activities from './pages/Activities';
import Workshops from './pages/Workshops';
import Menu from './pages/Menu';
import Shop from './pages/Shop';
import Groups from './pages/Groups';
import About from './pages/About';
import Contact from './pages/Contact';
import BlindDate from './pages/BlindDate';
import MugDrawing from './pages/MugDrawing';
import Booking from './pages/Booking';
import Confirmed from './pages/Confirmed';
import { startReveal } from './reveal';
import { CartProvider } from './components/CartContext';
import './styles/site.css';
import './styles/shared-ui.css';

const pages = {
  '/checkout': Checkout,
  '/': HomePage, '/activities': Activities, '/workshops': Workshops,
  '/cafe': Menu, '/shop': Shop, '/groups': Groups, '/about': About,
  '/contact': Contact, '/blind-date': BlindDate, '/mug-drawing': MugDrawing,
  '/booking': Booking, '/booking/confirmed': Confirmed,
};
const titles = {
  '/checkout': 'Checkout',
  '/activities': 'Activities', '/workshops': 'Workshops', '/cafe': 'Café Menu', '/shop': 'Shop',
  '/groups': 'Groups', '/about': 'About Us', '/contact': 'Contact', '/blind-date': 'Blind Date',
  '/mug-drawing': 'Mug Drawing', '/booking': 'Booking', '/booking/confirmed': 'You’re Booked',
};
const Page = pages[currentPage] || HomePage;
// Each page gets its own browser tab title, e.g. "Café Menu · A3det Fann"
if (titles[currentPage]) document.title = `${titles[currentPage]} · A3det Fann`;
createRoot(document.getElementById('root')).render(<CartProvider><ShapeDefinitions/><Header/><main><Page/></main><Footer/><dialog id="booking"><h3>Book a seat</h3><p>Online reservations are coming soon.</p><form method="dialog"><button>Close</button></form></dialog></CartProvider>);
startReveal();
