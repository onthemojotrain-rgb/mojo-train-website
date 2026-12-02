import { siteConfig, type SocialKey } from "@/config/site";
import { FacebookIcon, InstagramIcon, SpotifyIcon, TikTokIcon, YouTubeIcon } from "./Icons";

const META: Record<SocialKey, { label: string; Icon: typeof InstagramIcon }> = {
  instagram: { label: "Instagram", Icon: InstagramIcon },
  facebook: { label: "Facebook", Icon: FacebookIcon },
  youtube: { label: "YouTube", Icon: YouTubeIcon },
  spotify: { label: "Spotify", Icon: SpotifyIcon },
  tiktok: { label: "TikTok", Icon: TikTokIcon },
};

export default function SocialLinks({ size = "md", withLabels = false }: { size?: "md" | "lg"; withLabels?: boolean }) {
  const entries = (Object.keys(siteConfig.social) as SocialKey[]).filter((k) => siteConfig.social[k]);
  const box = size === "lg" ? "h-12 w-12" : "h-11 w-11";
  return (
    <ul className={`flex flex-wrap ${withLabels ? "gap-3" : "gap-2"}`}>
      {entries.map((k) => {
        const { label, Icon } = META[k];
        return (
          <li key={k}>
            <a
              href={siteConfig.social[k]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={withLabels ? undefined : `Mojo Train on ${label}`}
              className={`group flex items-center gap-3 rounded-sm border border-bone/15 text-bone/80 transition hover:border-cork hover:text-cork ${
                withLabels ? "min-h-12 px-4" : `${box} justify-center`
              }`}
            >
              <Icon width={size === "lg" ? 22 : 18} height={size === "lg" ? 22 : 18} />
              {withLabels && <span className="font-poster text-sm uppercase tracking-[0.18em]">{label}</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
