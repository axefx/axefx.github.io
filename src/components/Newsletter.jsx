import React from "react";
import config from "../../data/SiteConfig";

const Newsletter = () => {
  const { formAction, emailField } = config.newsletter;
  return (
    <div className="wrap narrow section newsletter">
      <h1>I test AI tools and show you the numbers</h1>
      <p>
        Not in the Demo is one email for each project I finish, written for
        people who code. It goes with the videos on my YouTube channel of the
        same name.
      </p>
      <h2>In every issue</h2>
      <ul>
        <li>What I built and how I tested it</li>
        <li>What surprised me</li>
        <li>What the results don&apos;t prove</li>
        <li>The code, so you can run it yourself</li>
      </ul>
      {formAction ? (
        <form className="panel" action={formAction} method="post">
          <label htmlFor="newsletter-email">Your email</label>
          <div className="field">
            <input
              id="newsletter-email"
              type="email"
              name={emailField}
              autoComplete="email"
              required
            />
            <button type="submit" className="button">
              Sign up
            </button>
          </div>
          <p className="meta">
            You&apos;ll get an email with a link to confirm. It&apos;s free, and
            you can unsubscribe any time.
          </p>
        </form>
      ) : (
        <p className="panel">
          Sign-ups open soon. Until then, new work goes up on{" "}
          <a href="https://www.youtube.com/@NotintheDemo">YouTube</a>.
        </p>
      )}
      <h2>See the work first</h2>
      <p>
        In the first project, I gave Claude 100 tools instead of 5. It read 3.7
        times as much for a typical question, and the answers were no better.{" "}
        <a href="https://www.youtube.com/watch?v=8LT8CUHe_go">
          Watch the video
        </a>{" "}
        or{" "}
        <a href="https://github.com/axefx/company-data-connector">
          read the code
        </a>
        .
      </p>
    </div>
  );
};

export default Newsletter;
