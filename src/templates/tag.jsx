import React from "react";
import Helmet from "react-helmet";
import { graphql } from "gatsby";
import PostListing from "../components/PostListing";
import config from "../../data/SiteConfig";
import { kebabCase } from "../utils";
import Layout from "../components/Layout";

export default class TagTemplate extends React.Component {
  render() {
    const tag = this.props.pageContext.tag;
    const postEdges = this.props.data.allMarkdownRemark.edges;
    return (
      <Layout>
        <Helmet>
          <title>{`Posts tagged as "${tag}" | ${config.siteTitle}`}</title>
          <link
            rel="canonical"
            href={`${config.siteUrl}/tags/${kebabCase(tag)}/`}
          />
        </Helmet>
        <PostListing
          title={`Posts about ${tag}`}
          level={1}
          postEdges={postEdges}
        />
      </Layout>
    );
  }
}

/* eslint no-undef: "off" */
export const pageQuery = graphql`
  query TagPage($tag: String) {
    allMarkdownRemark(
      limit: 1000
      sort: { fields: [fields___date], order: DESC }
      filter: { frontmatter: { tags: { in: [$tag] } } }
    ) {
      totalCount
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
            tags
            cover
          }
        }
      }
    }
  }
`;
