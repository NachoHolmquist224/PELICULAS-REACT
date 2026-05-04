const Footer = () => {
  return (
    <>
      <footer className="bg-slate-900 text-slate-300 py-6 text-center">
        <p className="text-sm">
          Tu catálogo de cine personal.
        </p>
        <p className="my-3">&copy; {new Date().getFullYear()} | Desarrollado por <a href="#" className="text-blue-500 hover:underline">Holmquist Ignacio</a></p>
        <p className="text-sm text-slate-500">Realizado con React & Tailwind CSS v4</p>
      </footer>
    </>
  );
};

export default Footer;
