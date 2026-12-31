module.exports = {
  blogPostDir: "sample-posts", // The name of directory that contains your posts.
  siteTitle: "axeFx", // Site title.
  siteTitleAlt: "Axel (axeFx), AI and data projects", // Alternative site title for SEO.
  siteLogo: "/logos/logo-1024.png", // Logo used for SEO and manifest.
  siteUrl: "https://axefx.github.io", // Domain of your website without pathPrefix.
  pathPrefix: "/", // Prefixes all links. For cases when deployed to example.github.io/gatsby-advanced-starter/.
  siteDescription:
    "Axel builds AI tools, tests them on real data, and publishes the results and the code.", // Website description used for RSS feeds/meta description tag.
  siteRss: "/rss.xml", // Path to the RSS file.
  postDefaultCategoryID: "Tech", // Default category for posts.
  userName: "Axel", // Username to display in the author segment.
  userLocation: "Los Angeles, California", // User location to display in the author segment.
  userAvatar: "https://avatars.githubusercontent.com/u/17439087?v=4", // User avatar to display in the author segment.
  // The paragraphs on the About page.
  userDescription: [
    "I'm Axel, a developer in Los Angeles. My background is in web development, data science and machine learning.",
    "I build AI tools and test them on real data. Then I publish the results, including what they don't prove, along with the code so you can run it yourself.",
  ],
  // Links to social profiles/projects you want to display in the author segment/navigation bar.
  userLinks: [
    {
      label: "GitHub",
      url: "https://github.com/axefx",
    },
    {
      label: "YouTube",
      url: "https://www.youtube.com/@NotintheDemo",
    },
    {
      label: "Email",
      url: "mailto:axacorro@gmail.com",
    },
  ],
  // Newsletter sign-up page. The page says sign-ups open soon until formAction is filled in.
  // Copy both values from the form's HTML embed code in the newsletter service.
  newsletter: {
    formAction: "https://app.kit.com/forms/10397569/subscriptions", // The form's action="..." address.
    emailField: "email_address", // The email input's name="..." value.
  },
  copyright: `© ${new Date().getFullYear()} axeFx`, // Copyright string for the footer of the website and RSS feed.
  themeColor: "#14452d", // Used for setting manifest and progress theme colors.
  backgroundColor: "#0a0f0c", // Used for setting manifest background color.
};
