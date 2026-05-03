const Footer = () => {
  return (
    <>
      <footer>
        <p >
          Tu catálogo de cine personal.
        </p>
        <p >&copy; {new Date().getFullYear()} | Desarrollado por <a href="#" >Holmquist Ignacio</a></p>
        <p >Realizado con React & Tailwind CSS v4</p>
      </footer>
    </>
  );
};

export default Footer;
