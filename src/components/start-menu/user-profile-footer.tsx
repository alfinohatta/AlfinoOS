import Image from 'next/image';
import { Power } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function UserProfileFooter() {
  const avatarImage = PlaceHolderImages.find((img) => img.id === 'avatar');
  return (
    <div className="mt-auto flex items-center justify-between rounded-b-lg bg-black/5 px-6 py-3 backdrop-blur-sm border-t border-white/20">
      <div className="group flex cursor-pointer items-center gap-3 rounded-md p-1.5 -ml-1.5 transition-colors hover:bg-white/20">
        <div className="relative h-9 w-9">
          {avatarImage ? (
            <Image
              src={avatarImage.imageUrl}
              alt={avatarImage.description}
              width={36}
              height={36}
              data-ai-hint={avatarImage.imageHint}
              className="rounded-full"
            />
          ) : (
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400 text-sm font-bold text-white">
              AH
            </div>
          )}
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground">Alfino Hatta</h3>
        </div>
      </div>
      <button className="group flex h-9 w-9 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-white/20">
        <Power className="h-5 w-5 text-foreground transition-transform group-hover:scale-110" />
      </button>
    </div>
  );
}
