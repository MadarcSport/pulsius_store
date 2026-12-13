export default {
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/index3.html", destination: "/", permanent: true },
    ];
  },
};
