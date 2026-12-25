import React from "react";
import Helmet from "react-helmet";
import { graphql, Link } from "gatsby";
import Layout from "../components/Layout";
import PostListing from "../components/PostListing";
import Project from "../components/Project";
import SEO from "../components/SEO";
import config from "../../data/SiteConfig";
import projects from "../../data/projects";

const Index = ({ data }) => (
  <Layout>
    <Helmet>
      <title>{config.siteTitleAlt}</title>
      <link rel="canonical" href={config.siteUrl} />
    </Helmet>
    <SEO />
    <section className="hero">
      <div className="wrap">
        <h1>
          I build AI tools, test them on real data, and publish the results
        </h1>
        <p>
          I&apos;m Axel, a developer in Los Angeles with a background in web
          development, data science and machine learning.
        </p>
      </div>
    </section>
    <section className="wrap section">
      <h2>Latest project</h2>
      {projects.map((project) => (
        <Project key={project.title} {...project} />
      ))}
    </section>
    {config.newsletter.formAction ? (
      <section className="wrap section">
        <div className="panel invite">
          <p>One email for each project I finish, with the code.</p>
          <Link to="/newsletter/" className="button">
            Get the newsletter
          </Link>
        </div>
      </section>
    ) : null}
    <PostListing title="Writing" postEdges={data.allMarkdownRemark.edges} />
  </Layout>
);

export default Index;

export const pageQuery = graphql`
  query IndexQuery {
    allMarkdownRemark(
      limit: 2000
      sort: { fields: [fields___date], order: DESC }
    ) {
      edges {
        node {
          fields {
            slug
            date(formatString: "MMMM D, YYYY")
          }
          excerpt
          timeToRead
          frontmatter {
            title
            cover
          }
        }
      }
    }
  }
`;
