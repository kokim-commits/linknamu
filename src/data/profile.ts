export const profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  image: "/profile.svg",
};

export type LinkItem = {
  id: string; // 클릭 수 집계에 쓰는 고유 값 (바꾸면 새로 집계됩니다)
  title: string;
  url: string;
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/" },
  { id: "blog", title: "Blog", url: "https://velog.io/" },
];
