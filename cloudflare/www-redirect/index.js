// www.bahasgadget.com → https://bahasgadget.com, keeping path and query.
export default {
  fetch(request) {
    const url = new URL(request.url)
    url.protocol = 'https:'
    url.hostname = 'bahasgadget.com'
    return Response.redirect(url.toString(), 301)
  },
}
