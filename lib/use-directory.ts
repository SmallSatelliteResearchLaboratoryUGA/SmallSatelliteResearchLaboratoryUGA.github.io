"use client";

import { useEffect, useState } from "react";

export interface Member {
  name: string;
  role: string | null;
  photo: string | null; // file in /images/members/
  link: string | null;
}

export interface Directory {
  leadership: { name: string; members: Member[] }[];
  teams: { name: string; leads: Member[]; members: Member[] }[];
  alumni: { year: number; people: Member[] }[];
}

export const photoUrl = (member: Member) =>
  member.photo ? `/images/members/${member.photo}` : "/images/SSRLProfiles/default.png";

// The member list from the SSRL dashboard, added to the site by scripts/fetch-directory.mjs.
export function useDirectory() {
  const [directory, setDirectory] = useState<Directory | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch("/json/directory.json")
      .then((response) => {
        if (!response.ok) throw new Error(`status ${response.status}`);
        return response.json();
      })
      .then(setDirectory)
      .catch(() => setFailed(true));
  }, []);

  return { directory, failed };
}
