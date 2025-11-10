import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import Mission from './components/Mission';
import About from './components/About';
import Promises from './components/Promises';
import Founders from './components/Founders';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        { id: 'mission', element: document.querySelector('#mission') },
        { id: 'name', element: document.querySelector('#name') },
        { id: 'promises', element: document.querySelector('#promises') },
        { id: 'team', element: document.querySelector('#team') },
        { id: 'contact', element: document.querySelector('#contact') }
      ];

      const scrollPosition = window.scrollY + window.innerHeight / 2;
      const heroSection = document.querySelector('.hero-section');
      const teamSection = document.querySelector('.team-section');

      // Check if we're in the hero section (landing page)
      if (heroSection && scrollPosition < heroSection.offsetHeight) {
        setActiveSection('about-reflexlabs');
        setIsDarkMode(false);
      } else {
        let foundSection = false;
        sections.forEach(section => {
          if (section.element) {
            const sectionTop = section.element.offsetTop;
            const sectionBottom = sectionTop + section.element.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition <= sectionBottom) {
              setActiveSection(section.id);
              foundSection = true;
            }
          }
        });

        if (!foundSection) {
          setActiveSection('');
        }
      }

      // Toggle dark mode for sidebar when in team section
      if (teamSection) {
        const teamTop = teamSection.offsetTop;
        const teamBottom = teamTop + teamSection.offsetHeight;
        if (scrollPosition >= teamTop && scrollPosition <= teamBottom) {
          setIsDarkMode(true);
        } else {
          setIsDarkMode(false);
        }
      }

      // If at the top of the page, set "About Reflexlabs" as active
      if (window.scrollY < 100) {
        setActiveSection('about-reflexlabs');
      }
    };

    let scrollTimeout;
    const throttledScroll = () => {
      if (scrollTimeout) return;
      scrollTimeout = setTimeout(() => {
        handleScroll();
        scrollTimeout = null;
      }, 100);
    };

    window.addEventListener('scroll', throttledScroll);
    handleScroll(); // Call once on mount

    return () => {
      window.removeEventListener('scroll', throttledScroll);
      if (scrollTimeout) clearTimeout(scrollTimeout);
    };
  }, []);

  const scrollToSection = (sectionId) => {
    let targetSection;

    switch(sectionId) {
      case 'mission':
        targetSection = document.querySelector('#mission');
        break;
      case 'name':
        targetSection = document.querySelector('#name');
        break;
      case 'promises':
        targetSection = document.querySelector('#promises');
        break;
      case 'team':
        targetSection = document.querySelector('#team');
        break;
      case 'contact':
        targetSection = document.querySelector('#contact');
        break;
      default:
        return;
    }

    if (targetSection) {
      const headerHeight = document.querySelector('.main-header')?.offsetHeight || 0;
      const targetPosition = targetSection.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="App">
      <Header />
      <div className="vertical-separator"></div>
      <Sidebar
        activeSection={activeSection}
        isDarkMode={isDarkMode}
        scrollToSection={scrollToSection}
      />
      <Hero />
      <Mission />
      <About />
      <Promises />
      <Founders />
      <Footer />
    </div>
  );
}

export default App;
