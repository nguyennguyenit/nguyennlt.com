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
  bio: z.string().trim().min(1),
  homepagePositioning: z.object({
    lead: z.string().trim().min(1),
    emphasis: z.string().trim().min(1),
  }),
  introduction: z.string().trim().min(1),
  expertise: z.array(z.string().trim().min(1)).min(1),
  topics: z.array(z.string().trim().min(1)).min(1),
  highlights: z.array(z.string().trim().min(1)).min(1),
  avatar: mediaSchema.optional(),
  social: z.array(socialLinkSchema),
});

export type Author = z.infer<typeof authorSchema>;
export type SocialLink = z.infer<typeof socialLinkSchema>;

const AUTHORS: Record<string, Author> = {
  'Nguyễn NLT': authorSchema.parse({
    name: 'Nguyễn NLT',
    fullName: 'Nguyễn Lê Thái Nguyên',
    bio: 'AI + SEO + Digital Marketing. Viết về tech và growth cho thị trường Việt Nam.',
    homepagePositioning: {
      lead: 'AI + SEO + Digital Marketing.',
      emphasis: 'Viết về tech và growth cho thị trường Việt Nam.',
    },
    introduction:
      'Tôi viết về giao điểm giữa AI, SEO và Digital Marketing — tập trung vào ROI thực tế cho team nhỏ và freelancer Việt Nam.',
    expertise: ['AI', 'SEO', 'Digital Marketing'],
    topics: ['AI cho marketing', 'Technical SEO', 'Digital marketing cho SME'],
    highlights: [
      'Tư vấn và triển khai SEO cho website nha khoa, giáo dục và du lịch.',
      'Xây dựng hệ thống nội dung và quy trình Obsidian để duy trì 1–2 bài mỗi tuần.',
    ],
    avatar: {
      src: '/images/profile/nguyen-nlt.webp',
      alt: 'Chân dung Nguyễn Lê Thái Nguyên',
      width: 720,
      height: 720,
    },
    social: [
      { label: 'GitHub', href: 'https://github.com/nguyennguyenit' },
      { label: 'LinkedIn', href: 'https://linkedin.com/in/nguyennlt' },
    ],
  }),
};

export function getAuthor(name: string): Author {
  return AUTHORS[name] ?? AUTHORS['Nguyễn NLT']!;
}
