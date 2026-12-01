import cards from "virtual:gatehouse-cards";
import { renderToString } from "react-dom/server";
import { page } from "./page";

export function render(): string {
  return renderToString(page(cards));
}

const escape = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

export function head(): string {
  return `<title>${escape(cards.site.wordmark)}</title>\n    <meta name="description" content="${escape(cards.site.line)}" />`;
}
