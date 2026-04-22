export interface Author {
  name: string;
  fullName: string;
  bio: string;
  avatar?: string;
  social: SocialLink[];
}

export interface SocialLink {
  label: string;
  href: string;
}

const AUTHORS: Record<string, Author> = {
  'Nguyễn NLT': {
    name: 'Nguyễn NLT',
    fullName: 'Nguyễn Lê Thái Nguyên',
    bio: 'AI + SEO + Digital Marketing. Viết về tech và growth cho thị trường Việt Nam.',
    social: [
      { label: 'GitHub', href: 'https://github.com/nguyennguyenit' },
      { label: 'LinkedIn', href: 'https://linkedin.com/in/nguyennlt' },
    ],
  },
};

export function getAuthor(name: string): Author {
  return AUTHORS[name] ?? AUTHORS['Nguyễn NLT']!;
}
