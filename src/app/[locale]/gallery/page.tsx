import Gallery from "@/components/Gallery";
import { YouTubeIcon } from "@/components/Icons";
import VideoGrid from "@/components/VideoGrid";
import { ButtonA, Ornament, PageHero } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { photos } from "@/data/gallery";
import { videos } from "@/data/videos";
import { getDictionary, type Locale } from "@/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getDictionary(locale).gallery;
  return pageMetadata({ locale, route: "gallery", title: t.title, description: t.metaDescription });
}

export default async function GalleryPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const t = dict.gallery;

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.heading} lead={t.lead} image="/images/photos/harmonica-stage.jpg" />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24" aria-labelledby="photos">
        <h2 id="photos" className="font-display text-3xl text-bone sm:text-4xl">{t.photosHeading}</h2>
        <Ornament className="mt-3 mb-10" />
        <Gallery photos={photos} locale={locale} dict={dict} />
        <p className="mt-6 text-right text-sm text-smoke">
          {dict.common.photoCredit}: {siteConfig.photoCredit}
        </p>
      </section>

      <section className="border-t border-gold/25 bg-ink-2 py-16 lg:py-24" aria-labelledby="videos">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 id="videos" className="font-display text-3xl text-bone sm:text-4xl">{t.videosHeading}</h2>
          <Ornament className="mt-3 mb-10" />
          {videos.length ? (
            <VideoGrid videos={videos} locale={locale} dict={dict} />
          ) : (
            <div className="flex flex-col items-center gap-6 border border-dashed border-gold/40 px-6 py-14 text-center">
              <YouTubeIcon width={44} height={44} className="text-cork" />
              <p className="max-w-md text-lg text-smoke">{t.noVideos}</p>
              {siteConfig.social.youtube && (
                <ButtonA href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer" variant="ghost">
                  {t.subscribe}
                </ButtonA>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
