import { useEffect } from 'react';
import { useStore } from './state/store.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Listing from './components/Listing.jsx';
import Bag from './components/Bag.jsx';
import Coupons from './components/Coupons.jsx';
import Checkout from './components/Checkout.jsx';
import Success from './components/Success.jsx';

const screens = { list: Listing, bag: Bag, coupons: Coupons, checkout: Checkout, success: Success };

export default function App() {
  const { state } = useStore();
  const Screen = screens[state.screen] || Listing;
useEffect(() => { window.scrollTo(0, 0); }, [state.screen]);
  return (<><Header /><main id="main"><Screen /></main><Footer /></>);
}
