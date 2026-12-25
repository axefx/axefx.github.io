import React from "react";
import {
  LinkedinShareButton,
  RedditShareButton,
  TwitterShareButton,
} from "react-share";

const ShareLinks = ({ url, title }) => (
  <p className="share">
    <span>Share on</span>
    <LinkedinShareButton url={url} title={title}>
      LinkedIn
    </LinkedinShareButton>
    <RedditShareButton url={url} title={title}>
      Reddit
    </RedditShareButton>
    <TwitterShareButton url={url} title={title}>
      X
    </TwitterShareButton>
  </p>
);

export default ShareLinks;
