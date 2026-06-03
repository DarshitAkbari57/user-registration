import logo from '../../assets/logo.png';
import background from '../../assets/background.png';
import Footer from './Footer.jsx';
import LanguageDropdown from './LanguageDropdown.jsx';

export default function AuthLayout({ children, fullScreen = false }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-white">
      <div
        className="pointer-events-none absolute inset-0 bg-no-repeat bg-top bg-[length:100%_auto] hidden md:block"
        style={{ backgroundImage: `url(${background})` }}
        aria-hidden
      />

      <header className="relative z-10 flex items-center justify-between px-6 md:px-10 py-5">
        <img src={logo} alt="Woliba" className="h-7 md:h-8 w-auto" />
        <LanguageDropdown />
      </header>

      <main
        className={`relative z-10 flex items-center justify-center px-4 md:px-8 ${fullScreen ? 'min-h-[calc(100vh-180px)]' : 'min-h-[calc(100vh-180px)]'
          }`}
      >
        {children}
      </main>

      <Footer />
    </div>
  );
}
