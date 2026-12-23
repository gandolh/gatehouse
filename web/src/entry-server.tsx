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
  return `<title>${escape(`${APP_NAME} | ${cards.site.wordmark}`)}</title>\n    <meta name="description" content="${escape(cards.site.line)}" />`;
}
