import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="relative w-full max-w-sm rounded-[2rem] border-2 border-gray-800 bg-white px-8 py-12 dark:border-gray-300 dark:bg-gray-950">
        <div className="absolute right-4 top-4">
          <ThemeToggle />
        </div>
        <Profile {...profile} />
        <ul className="mt-10 flex flex-col gap-5">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard {...link} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
