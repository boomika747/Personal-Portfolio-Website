const Footer = () => {
  return (
    <footer className="py-8 border-t border-white/5 text-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Jane Doe. Designed & Built with passion.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
