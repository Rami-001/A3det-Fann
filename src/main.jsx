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
import './styles/site.css';
import './styles/shared-ui.css';

const pages = {
  '/': HomePage, '/activities': Activities, '/workshops': Workshops,
  '/cafe': Menu, '/shop': Shop, '/groups': Groups, '/about': About,
  '/contact': Contact, '/blind-date': BlindDate, '/mug-drawing': MugDrawing,
  '/booking': Booking, '/booking/confirmed': Confirmed,
};
const Page = pages[currentPage] || HomePage;
createRoot(document.getElementById('root')).render(<><Header/><main><Page/></main><Footer/><dialog id="booking"><h3>Book a seat</h3><p>Online reservations are coming soon.</p><form method="dialog"><button>Close</button></form></dialog></>);
startReveal();
