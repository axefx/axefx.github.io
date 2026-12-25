import React from "react";
import Helmet from "react-helmet";
import { Link } from "gatsby";
import Layout from "../components/Layout";
import config from "../../data/SiteConfig";

const NotFoundPage = () => (
  <Layout>
    <Helmet>
      <title>{`Page not found | ${config.siteTitle}`}</title>
    </Helmet>
    <div className="wrap narrow section">
      <h1>Page not found</h1>
      <p>
        There&apos;s nothing at this address. <Link to="/">See my work</Link>{" "}
        instead.
      </p>
    </div>
  </Layout>
);

export default NotFoundPage;
