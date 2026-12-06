import { GitHubIcon, LinkedInIcon, XIcon } from "../components/common/BrandIcons";

/** Profile socials in display order, with their icons. Empty URLs are dropped. */
export function socialLinks(socials: { github?: string; linkedin?: string; x?: string }) {
  return [
    { name: "GitHub", url: socials.github, Icon: GitHubIcon },
    { name: "LinkedIn", url: socials.linkedin, Icon: LinkedInIcon },
    { name: "X", url: socials.x, Icon: XIcon },
  ].filter((l): l is { name: string; url: string; Icon: typeof GitHubIcon } => Boolean(l.url));
}
