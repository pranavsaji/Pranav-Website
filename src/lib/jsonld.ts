// Serialize schema.org JSON-LD for a <script> tag. Escaping "<" stops any string in the data (a post title, a video
// title from a feed) from closing the script element early.
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
