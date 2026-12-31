export const profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  image: "https://placehold.co/224x224/orange/white",
};

export type LinkItem = {
  id: string; // 클릭 수 집계에 쓰는 고유 값 (바꾸면 새로 집계됩니다)
  title: string;
  url: string;
};

export const links: LinkItem[] = [
  { id: "github", title: "🐙 깃허브", url: "https://github.com/kokim-commits" },
  { id: "blog", title: "📝 블로그", url: "https://section.blog.naver.com/" },
  { id: "email", title: "✉️ 이메일", url: "mailto:balloonkko@naver.com" },
];
