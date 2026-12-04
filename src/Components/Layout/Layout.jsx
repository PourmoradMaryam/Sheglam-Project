import Header from "../Header";
import Footer from "../Footer";

const Layout = ({ children, showHeader = true }) => {
  return (
    <>
      {showHeader && <Header />}

      <main style={{ minHeight: "100vh" }}>{children}</main>

      <Footer />
    </>
  );
};

export default Layout;
