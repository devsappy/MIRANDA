import React, { useEffect } from 'react';
import gsap from 'gsap';
import LocomotiveScroll from 'locomotive-scroll';
import './App.css';

import Page1 from './components/Page1';
import Page2 from './components/Page2';
import Page3 from './components/Page3';
import Page4 from './components/Page4';
import Page5 from './components/Page5';
import Page6 from './components/Page6';

function App() {
  useEffect(() => {
    const scroll = new LocomotiveScroll({
      el: document.querySelector('#main'),
      smooth: true
    });

    const tl = gsap.timeline();

    tl.to("#page1", {
      y: "100vh",
      scale: 0.6,
      duration: 0
    })
    .to("#page1", {
      y: "30vh",
      duration: 1,
      delay: 1
    })
    .to("#page1", {
      y: "0vh",
      rotate: 360,
      scale: 1,
      duration: 0.7
    });

    return () => {
      scroll.destroy();
    };
  }, []);

  return (
    <div id="main">
      <Page1 />
      <Page2 />
      <Page3 />
      <Page4 />
      <Page5 />
      <Page6 />
    </div>
  );
}

export default App;