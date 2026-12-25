import React from "react";
import Helmet from "react-helmet";
import { graphql, Link } from "gatsby";
import Layout from "../components/Layout";
import SEO from "../components/SEO";
import ShareLinks from "../components/ShareLinks";
import config from "../../data/SiteConfig";
import { kebabCase } from "../utils";
import "./b16-tomorrow-dark.css";

const PostTemplate = ({ data, pageContext }) => {
  const { slug } = pageContext;
  const postNode = data.markdownRemark;
  const { fields, frontmatter: post } = postNode;
  const url = `${config.siteUrl}${slug}`;
  return (
    <Layout>
      <Helmet>
        <title>{`${post.title} | ${config.siteTitle}`}</title>
        <link rel="canonical" href={url} />
      </Helmet>
      <SEO postPath={slug} postNode={postNode} postSEO />
      <article className="wrap narrow section">
        <h1>{post.title}</h1>
        <p className="meta">
          {fields.date}, {postNode.timeToRead} min read, in{" "}
          <Link to={`/categories/${kebabCase(post.category)}/`}>
            {post.category}
          </Link>
        </p>
        <div
          className="post-body"
          dangerouslySetInnerHTML={{ __html: postNode.html }}
        />
        <ShareLinks url={url} title={post.title} />
      </article>
      <nav className="wrap narrow siblings" aria-label="More posts">
        <Link to={fields.prevSlug}>
          <span>Previous</span>
          {fields.prevTitle}
        </Link>
        <Link to={fields.nextSlug}>
          <span>Next</span>
          {fields.nextTitle}
        </Link>
      </nav>
    </Layout>
  );
};

export default PostTemplate;

export const pageQuery = graphql`
  query BlogPostBySlug($slug: String!) {
    markdownRemark(fields: { slug: { eq: $slug } }) {
      html
      timeToRead
      excerpt
      frontmatter {
        title
        cover
        category
      }
      fields {
        date(formatString: "MMMM D, YYYY")
        nextTitle
        nextSlug
        prevTitle
        prevSlug
      }
    }
  }
`;
