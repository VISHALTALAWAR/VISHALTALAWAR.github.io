import SiteHeader from './components/SiteHeader/SiteHeader';
import Hero from './sections/Hero/Hero';
import About from './sections/About/About';

function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
      </main>
    </>
  );
}

export default App;