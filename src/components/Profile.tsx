import Image from "next/image";

type Props = { name: string; bio: string; image: string };

export default function Profile({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={112}
        height={112}
        preload
        className="h-28 w-28 rounded-full object-cover shadow-[0_16px_32px_-10px_rgba(154,82,32,0.45)] ring-4 ring-white/80 dark:shadow-black/60 dark:ring-white/10"
      />
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-3 max-w-[17rem] text-balance break-keep text-[15px] leading-relaxed text-stone-600 dark:text-stone-400">{bio}</p>
    </header>
  );
}
