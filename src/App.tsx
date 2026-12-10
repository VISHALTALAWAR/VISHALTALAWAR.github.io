import SiteHeader from './components/SiteHeader/SiteHeader';
import Hero from './sections/Hero/Hero';
import About from './sections/About/About';
import Work from './sections/Work/Work';

function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Work />
      </main>
    </>
  );
}

export default App;