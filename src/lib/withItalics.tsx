/** Shows `*word*` in the copy as italics. */
export function withItalics(text: string) {
  return text.split(/\*([^*]+)\*/).map((part, i) => (i % 2 === 1 ? <em key={i}>{part}</em> : part));
}
