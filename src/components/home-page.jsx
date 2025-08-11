
'use client';

import VideoCard from '@/components/video-card';
import { Pagination } from '@/components/ui/pagination';
import { useLanguage } from '@/context/language-context';
import { useRouter } from 'next/navigation';

export default function HomePage({ videos, currentPage, totalPages, homePageHeading, homePageContent }) {
  const { t } = useLanguage();
  const router = useRouter();

  const handlePageChange = (page) => {
    router.push(`/?page=${page}`);
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8">
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <h1 className="text-2xl md:text-3xl font-bold font-headline">{t('all_videos')}</h1>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-x-4 gap-y-8">
          {videos.map((video, index) => (
            <VideoCard key={`${video.id}-${index}`} video={video} />
          ))}
        </div>
      </section>

      {(homePageHeading || homePageContent) && (
        <section className="mb-12">
            <div className="prose prose-invert max-w-none text-muted-foreground">
                {homePageHeading && <h2 className="text-2xl font-bold text-foreground mb-4">{homePageHeading}</h2>}
                {homePageContent && <p>{homePageContent}</p>}
            </div>
        </section>
      )}

      {totalPages > 1 && (
        <div className="mt-12">
          <Pagination 
            currentPage={currentPage} 
            totalPages={totalPages} 
            onPageChange={handlePageChange} 
          />
        </div>
      )}
    </div>
  );
}
