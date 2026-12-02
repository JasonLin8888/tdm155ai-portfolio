// Every page is built ahead of time from the Markdown in content/ (see lib/content.mjs).
export default {
  async redirects() {
    return [
      // The midterm site's old addresses (project-2), now under /midterm.
      { source: "/:section(brainstorming|inspiration|process|reflection)/:path*", destination: "/midterm/:section/:path*", permanent: true },
    ];
  },
  outputFileTracingIncludes: { "/*": ["./content/**/*"] },
};
