import React from "react";
import { Link } from "gatsby";

const PostListing = ({ title, level = 2, postEdges }) => {
  const Heading = `h${level}`;
  const PostHeading = `h${level + 1}`;
  return (
    <section className="wrap section">
      <Heading>{title}</Heading>
      <ul className="posts">
        {postEdges.map(({ node }) => (
          <li key={node.fields.slug}>
            <img src={node.frontmatter.cover} alt="" loading="lazy" />
            <div>
              <PostHeading>
                <Link to={node.fields.slug}>{node.frontmatter.title}</Link>
              </PostHeading>
              <p className="meta">
                {node.fields.date}, {node.timeToRead} min read
              </p>
              <p>{node.excerpt}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default PostListing;
