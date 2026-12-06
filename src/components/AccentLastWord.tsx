/** Renders a title with its last word emphasised, the typographic signature of section titles. */
export function AccentLastWord({ text }: { text: string }) {
  const split = text.lastIndexOf(' ')
  if (split < 0) return <em>{text}</em>
  return (
    <>
      {text.slice(0, split)} <em>{text.slice(split + 1)}</em>
    </>
  )
}
