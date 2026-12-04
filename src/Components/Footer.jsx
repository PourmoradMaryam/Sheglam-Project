const Footer = () => {
  return (
    <footer className="bg-black text-pink-300 px-8 py-20 mt-20">
      <h2 className="text-6xl font-extrabold tracking-tight text-center">
        SHEGLAM
      </h2>

      <p className="text-2xl text-center mt-6">
        Beauty begins with confidence.
      </p>

      <div className="flex justify-center flex-wrap gap-8 mt-10 text-2xl">
        <a href="/new" className="hover:text-white transition">
          New
        </a>

        <a href="/sale" className="hover:text-white transition">
          Sale
        </a>

        <a href="/collection" className="hover:text-white transition">
          Collection
        </a>

        <a href="/about" className="hover:text-white transition">
          About
        </a>
      </div>

      <div className="border-t border-pink-300/30 mt-12 pt-8">
        <p className="text-xl text-center">
          © 2026 SHEGLAM. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
