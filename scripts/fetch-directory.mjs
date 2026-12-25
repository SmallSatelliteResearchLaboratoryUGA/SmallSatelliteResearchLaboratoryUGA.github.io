#!/usr/bin/env node
// Downloads the member list and photos from the SSRL dashboard before a build.
// Any problem stops the build, which leaves the live site as it was.
//
// In GitHub Actions: node scripts/fetch-directory.mjs
//   needs DASHBOARD_CLIENT_ID and DASHBOARD_CLIENT_SECRET (a Cloudflare Access service token)
// On your computer:  node scripts/fetch-directory.mjs --sample
//   writes made-up people, unless a member list is already there (npm run dev does this)
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const DASHBOARD = process.env.DASHBOARD_URL ?? "https://dashboard.ssrl-dashboard.workers.dev";
const LIST_FILE = "public/json/directory.json"; // both are ignored by Git
const PHOTO_DIR = "public/images/members";
const PHOTO_SIZE = 480; // cards show photos at up to 160px; this stays sharp on dense screens
const DOWNLOADS_AT_ONCE = 6;

const headers = {
  "CF-Access-Client-Id": process.env.DASHBOARD_CLIENT_ID ?? "",
  "CF-Access-Client-Secret": process.env.DASHBOARD_CLIENT_SECRET ?? "",
};

// Returns the response, or null for a 404. Retries problems that may pass.
async function get(url, attempt = 1) {
  let problem;
  try {
    const response = await fetch(DASHBOARD + url, { headers, redirect: "manual", signal: AbortSignal.timeout(60_000) });
    if (response.ok || response.status === 404) return response.ok ? response : null;
    // Access answers with its sign-in page, or refuses, when the token is wrong or expired.
    if ([301, 302, 401, 403].includes(response.status)) {
      throw new Error(`The dashboard refused this build (${response.status}). Check that the service token is correct and hasn't expired.`);
    }
    problem = `status ${response.status}`;
  } catch (error) {
    if (error.message.startsWith("The dashboard refused")) throw error;
    problem = error.message;
  }
  if (attempt === 4) throw new Error(`Could not download ${url.split("/").slice(0, 3).join("/")}: ${problem}`);
  await new Promise((resolve) => setTimeout(resolve, attempt * 2000));
  return get(url, attempt + 1);
}

const isSafeLink = (link) => link === null || /^https?:\/\/\S+$/.test(link) || /^\/(?![/\\])\S*$/.test(link);
const isPerson = (p) =>
  typeof p?.name === "string" &&
  p.name !== "" &&
  (p.role === null || typeof p.role === "string") &&
  (p.photo === null || typeof p.photo === "string") &&
  isSafeLink(p.link);
const everyone = (list) => [
  ...list.leadership.flatMap((group) => group.members),
  ...list.teams.flatMap((team) => [...team.leads, ...team.members]),
  ...list.alumni.flatMap((year) => year.people),
];

function check(list) {
  const complete = Number.isSafeInteger(list?.revision) && list.leadership?.length && list.teams?.length && list.alumni?.length;
  if (!complete) throw new Error("The member list is empty or incomplete, so nothing was changed.");
  if (!everyone(list).every(isPerson)) throw new Error("Someone in the member list has a missing name or an unsafe link.");
}

async function download() {
  const { default: sharp } = await import("sharp");
  const response = await get("/api/export");
  if (!response) throw new Error("The dashboard has no member list at /api/export.");
  const list = await response.json();
  check(list);

  fs.rmSync(PHOTO_DIR, { recursive: true, force: true });
  fs.mkdirSync(PHOTO_DIR, { recursive: true });
  const files = new Map(); // photo key -> file name, or null if the photo is gone
  const waiting = [...new Set(everyone(list).map((p) => p.photo).filter(Boolean))];
  await Promise.all(
    Array.from({ length: DOWNLOADS_AT_ONCE }, async () => {
      for (let key = waiting.shift(); key; key = waiting.shift()) {
        const photo = await get(`/api/photos/${encodeURIComponent(key)}`);
        // Named from a hash, so nothing typed into the dashboard becomes a file name.
        const file = photo && `${createHash("sha256").update(key).digest("hex").slice(0, 20)}.webp`;
        if (photo) {
          await sharp(Buffer.from(await photo.arrayBuffer()))
            .rotate() // apply the camera's rotation; the rest of its hidden data is dropped
            .resize(PHOTO_SIZE, PHOTO_SIZE, { fit: "outside", withoutEnlargement: true })
            .webp({ quality: 82 })
            .toFile(path.join(PHOTO_DIR, file));
        }
        files.set(key, file);
      }
    })
  );
  for (const person of everyone(list)) person.photo = files.get(person.photo) ?? null;
  fs.writeFileSync(LIST_FILE, JSON.stringify(list));

  // Logs of a public repository are public, so only numbers here.
  const saved = [...files.values()].filter(Boolean).length;
  console.log(`Revision ${list.revision}: ${list.teams.length} teams, ${list.alumni.length} alumni years, ${saved} photos (${files.size - saved} missing).`);
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `revision=${list.revision}\n`);
}

function writeSample() {
  if (fs.existsSync(LIST_FILE)) return;
  const person = (name, role = null) => ({ name, role, photo: null, link: null });
  const list = {
    revision: 0,
    leadership: [
      { name: "Principal Investigator", members: [person("Dr. Sample Director", "Director")] },
      { name: "Lab Manager", members: [person("Sample Manager", "Lab Manager")] },
    ],
    teams: [
      { name: "Sample Mission", leads: [person("Ada Example", "Chief Engineer")], members: [person("Ben Example", "Software"), person("Cam Example")] },
      { name: "Sample Interns", leads: [], members: [person("Dee Example")] },
    ],
    alumni: [
      { year: 2025, people: [person("Eli Example", "Mission Operations")] },
      { year: 2024, people: [person("Fay Example")] },
    ],
  };
  fs.writeFileSync(LIST_FILE, JSON.stringify(list));
  console.log(`Wrote made-up members to ${LIST_FILE}. The real list is only downloaded when the site is deployed.`);
}

try {
  if (process.argv.includes("--sample")) writeSample();
  else await download();
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
