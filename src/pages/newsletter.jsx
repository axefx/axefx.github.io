import React from "react";
import Helmet from "react-helmet";
import Newsletter from "../components/Newsletter";
import Layout from "../components/Layout";
import config from "../../data/SiteConfig";

const title = `Newsletter | ${config.siteTitle}`;
const description =
  "One email for each AI project I test: what I built, what surprised me, and the code to run it yourself.";

const NewsletterPage = () => (
  <>
    <Layout>
      <Newsletter />
    </Layout>
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <link rel="canonical" href={`${config.siteUrl}/newsletter/`} />
    </Helmet>
  </>
);

export default NewsletterPage;
