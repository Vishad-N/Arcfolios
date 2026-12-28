export default function sitemap() {
  return ['', '/how-it-works', '/portfolio-view', '/industries/manufacturing', '/industries/dealer-groups', '/platform', '/faq', '/book-a-demo']
    .map(path => ({ url: `https://arcfolios.ai${path}` }));
}
