import { Card, Heading, Text } from "../../ui";
import { COPY } from "../../content/copy";

export default function History() {
  return (
    <div className="page">
      <Heading level={1} eyebrow={COPY.history.eyebrow.text}>{COPY.history.heading.text}</Heading>
      <Card title={COPY.history.emptyTitle.text} flat>
        <Text tone="muted">{COPY.history.emptyBody.text}</Text>
      </Card>
    </div>
  );
}
