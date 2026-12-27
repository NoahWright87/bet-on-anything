import { Heading, Link, Text } from "../../ui";
import { COPY, fillParts } from "../../content/copy";
import { withItalics } from "../../lib/withItalics";

export default function About() {
  return (
    <div className="page">
      <Heading level={1}>{COPY.about.heading.text}</Heading>
      {COPY.about.body.text.split("\n\n").map((paragraph) => (
        <Text key={paragraph}>{withItalics(paragraph)}</Text>
      ))}
      <Text tone="muted">
        {fillParts(COPY.about.credit, {
          noah: <Link key="noah" href="https://noahwright.dev" isExternal>Noah Wright</Link>,
          design: <Link key="design" href="https://github.com/NoahWright87/design" isExternal>@noahwright/design</Link>,
        })}
      </Text>
    </div>
  );
}
