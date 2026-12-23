export const APP_NAME = "Gatehouse";

// A line across the top with a tag that carries the name; on a phone a slim bar in the page's flow,
// since a hanging tag would cover the section links that stick there.
export function NameBar() {
  return (
    <p className="pointer-events-none fixed inset-x-0 top-0 z-name-bar h-0.75 bg-accent font-ui text-[0.75rem] leading-4.5 font-medium text-ground max-sm:sticky max-sm:h-5 max-sm:leading-5 terminal:bg-button terminal:text-on-button ninety-six:bg-bar ninety-six:font-bold ninety-six:text-on-bar">
      <span className="absolute top-0 right-6 h-4.5 rounded-b-[0.375rem] bg-inherit px-2.5 max-sm:static max-sm:block max-sm:h-5 max-sm:rounded-none max-sm:px-4 max-sm:text-right terminal:rounded-none ninety-six:rounded-none ninety-six:shadow-tag">
        {APP_NAME}
      </span>
    </p>
  );
}
