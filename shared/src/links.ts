export function resolveLink(link: string, origin: string): string {
  if (/^\/[^\s]*$/.test(link)) return link;
  const host = /^host:([a-z0-9-]+)$/.exec(link);
  if (host !== null) {
    if (!URL.canParse(origin)) throw new Error(`origin is not an address: ${origin}`);
    return `https://${host[1]}.${new URL(origin).host}/`;
  }
  if (/^https:\/\/[^\s/]+[^\s]*$/.test(link)) return link;
  throw new Error(`not a card link: ${link}`);
}

export function displayAddress(link: string): string {
  if (/^\/[^\s]*$/.test(link)) return link;
  const host = /^host:([a-z0-9-]+)$/.exec(link);
  if (host !== null) return `${host[1]}.`;
  if (/^https:\/\/[^\s/]+[^\s]*$/.test(link)) return link.slice("https://".length);
  throw new Error(`not a card link: ${link}`);
}
