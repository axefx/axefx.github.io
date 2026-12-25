import React from "react";
import Helmet from "react-helmet";
import Layout from "../components/Layout";
import config from "../../data/SiteConfig";

const AboutPage = () => (
  <Layout>
    <Helmet>
      <title>{`About | ${config.siteTitle}`}</title>
      <link rel="canonical" href={`${config.siteUrl}/about/`} />
    </Helmet>
    <div className="wrap section about">
      <img src={config.userAvatar} alt={config.userName} />
      <div>
        <h1>About</h1>
        {config.userDescription.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>
          I explain each project on video at{" "}
          <a href="https://www.youtube.com/@NotintheDemo">Not in the Demo</a>,
          and the code is on <a href="https://github.com/axefx">GitHub</a>.
        </p>
      </div>
    </div>
  </Layout>
);

export default AboutPage;
