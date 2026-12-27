"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input } from "../ui";
import { createTable } from "../lib/api";
import { ROOM_CODE_LENGTH, sanitizeRoomCode } from "../lib/roomCode";
import { COPY } from "../content/copy";

export default function Home() {
  const [roomCode, setRoomCode] = useState("");
  const [hosting, setHosting] = useState(false);
  const [hostError, setHostError] = useState<string>();
  const router = useRouter();

  const canJoin = roomCode.length === ROOM_CODE_LENGTH;

  const joinTable = (e: React.FormEvent) => {
    e.preventDefault();
    if (canJoin) router.push(`/table/${roomCode}`);
  };

  const hostTable = async () => {
    setHosting(true);
    setHostError(undefined);
    try {
      router.push(`/table/${await createTable()}`);
    } catch (err) {
      setHostError(err instanceof Error ? err.message : "Couldn't create a table.");
      setHosting(false);
    }
  };

  return (
    <>
      <section className="landing-hero" aria-label="Join or host a table">
        <form className="landing-hero__join" onSubmit={joinTable}>
          <div className="room-code">
            <Input
              label="Room code"
              name="roomCode"
              placeholder="ROOM CODE"
              value={roomCode}
              onChange={(e) => setRoomCode(sanitizeRoomCode(e.target.value))}
            />
          </div>
          <Button type="submit" size="large" disabled={!canJoin}>
            JOIN
          </Button>
        </form>
        <div className="landing-hero__host">
          <Button
            size="large"
            color="secondary"
            onClick={hostTable}
            disabled={hosting}
            style={{ fontSize: "var(--text-xl)", padding: "1.25rem 1.5rem" }}
          >
            {hosting ? "…" : "HOST"}
          </Button>
        </div>
      </section>

      <div className="page">
        {hostError && (
          <p className="notice" role="alert">
            {hostError}
          </p>
        )}
        <div className="about-link">
          <Button variant="outline" onClick={() => router.push("/about")}>
            {COPY.home.aboutButton.text}
          </Button>
        </div>
      </div>
    </>
  );
}

