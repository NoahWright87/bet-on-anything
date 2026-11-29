import { Card, Heading, Link, Text } from "../../ui";
import { COPY, fillParts } from "../../content/copy";

export default function About() {
  return (
    <div className="page">
      <Heading level={1} eyebrow={COPY.about.eyebrow.text}>{COPY.site.name.text}</Heading>
      <Card title={COPY.about.cardTitle.text} elevated>
        <Text>{COPY.about.body.text}</Text>
      </Card>
      <Text tone="muted">
        {fillParts(COPY.about.credit, {
          noah: <Link key="noah" href="https://noahwright.dev" isExternal>Noah Wright</Link>,
          design: <Link key="design" href="https://github.com/NoahWright87/design" isExternal>@noahwright/design</Link>,
        })}
      </Text>
    </div>
  );
}
