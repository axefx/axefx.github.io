import React from "react";
import Helmet from "react-helmet";
import { graphql } from "gatsby";
import PostListing from "../components/PostListing";
import config from "../../data/SiteConfig";
import { kebabCase } from "../utils";
import Layout from "../components/Layout";

export default class CategoryTemplate extends React.Component {
  render() {
    const category = this.props.pageContext.category;
    const postEdges = this.props.data.allMarkdownRemark.edges;
    return (
      <Layout>
        <Helmet>
          <title>{`Posts in category "${category}" | ${config.siteTitle}`}</title>
          <link
            rel="canonical"
            href={`${config.siteUrl}/categories/${kebabCase(category)}/`}
          />
        </Helmet>
        <PostListing
          title={`Posts about ${category}`}
          level={1}
          postEdges={postEdges}
        />
      </Layout>
    );
  }
}

/* eslint no-undef: "off"*/
export const pageQuery = graphql`
  query CategoryPage($category: String) {
    allMarkdownRemark(
      limit: 1000
      sort: { fields: [fields___date], order: DESC }
      filter: { frontmatter: { category: { eq: $category } } }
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
