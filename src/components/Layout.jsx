import React from "react";
import Helmet from "react-helmet";
import { Link } from "gatsby";
import SiteLogo from "../../static/logos/SiteLogo-noBG.svg";
import config from "../../data/SiteConfig";
import "../styles/site.css";

const Layout = ({ children }) => (
  <>
    <Helmet htmlAttributes={{ lang: "en" }}>
      <meta name="description" content={config.siteDescription} />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap"
      />
    </Helmet>
    <header className="site-header">
      <div className="wrap">
        <Link to="/" className="logo">
          <img src={SiteLogo} alt="axeFx home" />
        </Link>
        <nav aria-label="Main">
          <Link to="/">Work</Link>
          <Link to="/newsletter/">Newsletter</Link>
          <Link to="/about/">About</Link>
        </nav>
      </div>
    </header>
    <main>{children}</main>
    <footer className="site-footer">
      <div className="wrap">
        <span>{config.copyright}</span>
        <ul>
          {config.userLinks.map((link) => (
            <li key={link.label}>
              <a href={link.url}>{link.label}</a>
            </li>
          ))}
          <li>
            <a href={config.siteRss}>RSS</a>
          </li>
        </ul>
      </div>
    </footer>
  </>
);

export default Layout;
