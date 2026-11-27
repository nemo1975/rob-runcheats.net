import fs from 'node:fs';

const replacements = [
  ["title: 'ROB RUN cheats: what to review first'", "title: 'ROB RUN Cheats: what to review first'"],
  ["title: 'ROB RUN player ESP: role, clan, and distance'", "title: 'ROB RUN Cheats player ESP: role, clan, and distance'"],
  ["title: 'ROB RUN soft aim options'", "title: 'ROB RUN Cheats soft aim options'"],
  ["title: 'ROB RUN vehicle markers for chases'", "title: 'ROB RUN Cheats vehicle markers for chases'"],
  ["title: 'ROB RUN radar features'", "title: 'ROB RUN Cheats radar features'"],
  ["title: 'ROB RUN gathering node ESP'", "title: 'ROB RUN Cheats gathering node ESP'"],
  ["title: 'ROB RUN world and event markers'", "title: 'ROB RUN Cheats world and event markers'"],
  ["title: 'ROB RUN cheats PC setup on Windows'", "title: 'ROB RUN Cheats PC setup on Windows'"],
  ["title: 'ROB RUN anti-cheat and compatibility notes'", "title: 'ROB RUN Cheats compatibility and anti-cheat notes'"],
  ["title: 'ROB RUN roles, cops, and clans'", "title: 'ROB RUN Cheats roles, cops, and clans'"],
  ["title: 'ROB RUN gameplay guide: heists, cops, and wipes'", "title: 'ROB RUN Cheats gameplay guide: heists, cops, and wipes'"],
  ["title: 'ROB RUN access and client compatibility'", "title: 'ROB RUN Cheats Early Access and PC access'"],
  ["title: 'ROB RUN regions and Looty Bay servers'", "title: 'ROB RUN Cheats regions and Looty Bay servers'"],
];

for (const file of ['src/data/blog/posts.ts', 'src/i18n/en.ts']) {
  let c = fs.readFileSync(file, 'utf8');
  for (const [from, to] of replacements) c = c.split(from).join(to);
  c = c
    .replace("eyebrow: 'Guides',\n    title: 'ROB RUN guides and updates',", "eyebrow: 'ROB RUN Cheats Blog',\n    title: 'ROB RUN Cheats guides and updates',")
    .replace(
      "subtitle: 'Looty Bay context, PC setup, status habits, and store review notes for ROB RUN players.',",
      "subtitle: 'Looty Bay context, PC setup, status habits, and store review notes for ROB RUN Cheats players.',",
    )
    .replace("latestTitle: 'Latest articles',", "latestTitle: 'Latest ROB RUN Cheats articles',")
    .replace(
      "latestSubtitle: 'Filter by topic to find setup notes, gameplay context, and product review habits.',",
      "latestSubtitle: 'Filter ROB RUN Cheats guides by topic for setup notes, gameplay context, and product review habits.',",
    )
    .replace("emptyFilter: 'No articles match this filter.',", "emptyFilter: 'No ROB RUN Cheats articles match this filter.',")
    .replace("viewAll: 'View all articles',", "viewAll: 'View all ROB RUN Cheats articles',");
  fs.writeFileSync(file, c);
  console.log('updated', file);
}
