import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "this is about page",
};

const AboutPage = () => {
  return (
    <section>
      <h1>About</h1>
    </section>
  );
};

export default AboutPage;
