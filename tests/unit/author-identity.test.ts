import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadAuthorIdentity } from '@/lib/author-identity';

const SKILL_ROOTS = ['.agents/skills', '.claude/skills', '.cursor/skills'];

const PRIVATE_IDENTITY_MARKERS = [
  'Dewee',
  'dewee.sh',
  'trong team leader của GoClaw',
  'Đại học Công nghệ Thông tin',
  '20 nhân sự',
];

function walkFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const fullPath = path.join(dir, entry);
    if (statSync(fullPath).isDirectory()) return walkFiles(fullPath);
    return [fullPath];
  });
}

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

  it('keeps the site-local default audience', () => {
    expect(identity.defaultAudience.who).toBe('non-tech user');
    expect(identity.defaultAudience.level).toBe('beginner');
  });

  it('keeps the site-local article voice', () => {
    expect(identity.voice.writer).toBe('mình');
    expect(identity.voice.reader).toBe('bạn');
    expect(identity.voice.rules.some((rule) => rule.includes('mình/bạn'))).toBe(true);
    expect(identity.voice.rules.some((rule) => rule.includes('tự trào'))).toBe(true);
  });

  it('records the GoClaw contributor role without upgrading it', () => {
    const goclaw = identity.relationships.find((item) => item.subject === 'GoClaw');
    expect(goclaw?.role).toBe('contributor');
    expect(goclaw?.roleExact).toBe('trong team leader của GoClaw');
    expect(goclaw?.allowedWording).toContain('trong team leader của GoClaw');
    expect(goclaw?.forbiddenUpgrades).toEqual(
      expect.arrayContaining(['owner', 'maintainer', 'là team leader của GoClaw']),
    );
    expect(goclaw?.unaffiliatedReviewForbidden).toBe(true);
  });

  it('keeps Dewee as the commercial edition, separate from public GoClaw', () => {
    const dewee = identity.products.find((item) => item.name === 'Dewee');
    expect(dewee?.kind).toBe('commercial-edition');
    expect(dewee?.of).toBe('GoClaw');
    expect(dewee?.url).toBe('https://dewee.sh/');
    expect(dewee?.spelling.forbidden).toContain('Dewey');
    expect(dewee?.approvedContrastsWithoutFreshSource).toEqual([
      'nhiều tính năng hơn',
      'bảo mật tốt hơn',
    ]);
  });
});

describe('portable skills stay free of site-private identity', () => {
  it.each(SKILL_ROOTS)('does not embed GoClaw/Dewee identity facts in %s', (root) => {
    const files = walkFiles(path.resolve(process.cwd(), root));
    const hits = files.flatMap((filePath) => {
      const text = readFileSync(filePath, 'utf-8');
      return PRIVATE_IDENTITY_MARKERS.filter((marker) => text.includes(marker)).map(
        (marker) => `${path.relative(process.cwd(), filePath)}: ${marker}`,
      );
    });
    expect(hits).toEqual([]);
  });

  it('keeps the identity file path in the site contract, not in SKILL.md', () => {
    const skill = readFileSync('.agents/skills/blog-write/SKILL.md', 'utf-8');
    const contract = readFileSync(
      '.agents/skills/blog-write/references/project-contract.md',
      'utf-8',
    );
    expect(skill).not.toContain('src/content/pages/author-identity.yaml');
    expect(contract).toContain('src/content/pages/author-identity.yaml');
  });

  it('stops and asks when the site identity file is missing', () => {
    const editorial = readFileSync(
      '.agents/skills/blog-write/references/editorial-method.md',
      'utf-8',
    );
    const skill = readFileSync('.agents/skills/blog-write/SKILL.md', 'utf-8');
    expect(editorial).toMatch(/If the file exists but some fields below are missing, \*\*stop\*\*/);
    expect(editorial).toMatch(/assume `mình`/);
    expect(editorial).toContain('bạn');
    expect(editorial).toContain('Do not assume non-tech.');
    expect(editorial).toMatch(/If missing, \*\*ask\*\*/);
    expect(editorial).toMatch(/\*\*Propose\*\* a Voice card/);
    expect(skill).toMatch(/if that file is missing \*\*or required fields are missing\*\*/);
    expect(skill).not.toContain('nguyennlt is a freelancer');
    expect(editorial).not.toContain('nguyennlt is a freelancer');
  });
});
