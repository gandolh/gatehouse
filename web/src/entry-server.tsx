import cards from "virtual:gatehouse-cards";
import { renderToString } from "react-dom/server";
import { APP_NAME } from "./components/NameBar";
import { page } from "./page";

export function render(): string {
  return renderToString(page(cards));
}

const escape = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

export function head(): string {
  const title = escape(`${APP_NAME} | ${cards.site.wordmark}`);
  const description = escape(cards.site.line);
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
  ].join("\n    ");
}
