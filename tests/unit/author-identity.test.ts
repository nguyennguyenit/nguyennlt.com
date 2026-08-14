import { describe, expect, it } from 'vitest';
import { loadAuthorIdentity } from '@/lib/author-identity';

describe('loadAuthorIdentity', () => {
  const identity = loadAuthorIdentity();

  it('keeps the site-local profile and biography', () => {
    expect(identity.profile).toContain('đam mê công nghệ');
    expect(identity.education.school).toContain('Đại học Công nghệ Thông tin');
    expect(identity.current).toBe('Fullstack Digital Marketing Freelancer');
    expect(identity.past.some((item) => item.includes('20 nhân sự'))).toBe(true);
    expect(identity.writingTopics).toEqual(['Digital Marketing', 'SEO', 'AI Automation']);
    expect(identity.manner).toEqual(['dễ hiểu', 'chân thành', 'mộc mạc', 'giản dị', 'hài hước']);
  });

  it('keeps the site-local article voice', () => {
    expect(identity.voice.writer).toBe('mình');
    expect(identity.voice.reader).toBe('bạn');
    expect(identity.voice.rules.some((rule) => rule.includes('mình/bạn'))).toBe(true);
    expect(identity.voice.rules.some((rule) => rule.includes('tự trào'))).toBe(true);
    expect(identity.voice.rules.some((rule) => rule.includes('3–5'))).toBe(true);
  });
});
