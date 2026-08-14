import { z } from 'zod';
import { mediaSchema } from './media';

const httpsUrlSchema = z.url().refine((href) => new URL(href).protocol === 'https:', {
  message: 'Social links must use HTTPS',
});

export const socialLinkSchema = z.object({
  label: z.string().trim().min(1),
  href: httpsUrlSchema,
});

export const authorSchema = z.object({
  name: z.string().trim().min(1),
  fullName: z.string().trim().min(1),
  email: z.email(),
  bio: z.string().trim().min(1),
  homepagePositioning: z.object({
    lead: z.string().trim().min(1),
    emphasis: z.string().trim().min(1),
    emphasisAccent: z.string().trim().min(1),
  }),
  introduction: z.array(z.string().trim().min(1)).min(1),
  expertise: z.array(z.string().trim().min(1)).min(1),
  topics: z.array(z.string().trim().min(1)).min(1),
  avatar: mediaSchema.optional(),
  social: z.array(socialLinkSchema),
});

export type Author = z.infer<typeof authorSchema>;
export type SocialLink = z.infer<typeof socialLinkSchema>;

const AUTHORS: Record<string, Author> = {
  nguyennlt: authorSchema.parse({
    name: 'nguyennlt',
    fullName: 'Nguyễn Lê Thái Nguyên',
    email: 'nguyennlt.ncc@gmail.com',
    bio: 'Solo-builder. 10+ năm kinh nghiệm trong lĩnh vực Digital Marketing. Đam mê nghiên cứu AI & Automation, ứng dụng AI vào ngành.',
    homepagePositioning: {
      lead: 'AI + SEO + Digital Marketing.',
      emphasis: 'Viết về ứng dụng AI trong Digital Marketing',
      emphasisAccent: 'Digital Marketing',
    },
    introduction: [
      'Chào, mình là Nguyên. Một Digital Marketer thuần chủng rồi tự nhiên rẽ sang Vibe Coder lúc nào không hay.',
      'Giờ mình đang lọ mọ ứng dụng AI vào Digital Marketing và Ecommerce. Bạn có cùng đam mê thì vô chém chung.',
      'Không slogan truyền cảm hứng. Chỉ kể chuyện nghề thôi. Bạn học được gì thì học, không học được gì thì too bad, nhá!',
    ],
    expertise: [
      'Facebook Ads',
      'Google Ads',
      'Tiktok Ads',
      'SEO',
      'AI & Automation',
      'Vibe Coding',
    ],
    topics: ['AI cho marketing', 'Technical SEO', 'Digital marketing cho SME'],
    avatar: {
      src: '/images/profile/nguyen-nlt.webp',
      alt: 'Chân dung Nguyễn Lê Thái Nguyên',
      width: 720,
      height: 720,
    },
    social: [
      { label: 'Facebook', href: 'https://facebook.com/nguyennguyen.uit' },
      { label: 'Substack', href: 'https://substack.com/@nguyennlt' },
      { label: 'GitHub', href: 'https://github.com/nguyennguyenit' },
    ],
  }),
};

export function getAuthor(name: string): Author {
  return AUTHORS[name] ?? AUTHORS.nguyennlt!;
}
