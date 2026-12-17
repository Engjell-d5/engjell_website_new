import { getBlogs } from '@/lib/data';
import { EXPERTISE } from '@/lib/expertise';
import { BIOS, ONE_LINE } from '@/lib/bio';
import { SQ_ESSAYS, SQ_ONE_LINE } from '@/lib/sq';
import { START_HERE_SLUG } from '@/lib/site';
import { NOTE_THEMES } from '@/lib/notes-themes';
import { VENTURES } from '@/lib/ventures';
import { PRESS } from '@/lib/press';
import { SPEAKING_CREDITS, GUEST_APPEARANCES, JURY_AND_MENTORING } from '@/lib/speaking';

/**
 * /llms.txt (llmstxt.org): a plain-text map of the site for AI assistants.
 *
 * AI visibility sweeps showed assistants either couldn't find him at all or
 * pieced him together from third-party pages. This gives them the facts and
 * the pages to cite in one fetch. Every line comes from a constant the pages
 * themselves render (bio, ventures, journal list), so it can't
 * drift from the site. Per request for the same reason as app/sitemap.ts: the
 * Docker build has no DATABASE_URL, so a build-time file would list no posts.
 */
export const dynamic = 'force-dynamic';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

export async function GET() {
  // Essays come from the d5 API; getBlogs returns none when it can't reach it.
  let posts: { title: string; slug: string; excerpt: string }[] = [];
  try {
    posts = (await getBlogs()).filter((b) => b.published);
  } catch (err) {
    console.error('[llms.txt] getBlogs failed; listing pages only:', err);
  }
  // The pinned essay is the one to read first, so it leads the list.
  posts.sort((a, b) => Number(b.slug === START_HERE_SLUG) - Number(a.slug === START_HERE_SLUG));

  const line = (title: string, path: string, note: string) =>
    `- [${title}](${siteUrl}${path})${note ? `: ${note}` : ''}`;

  const body = [
    '# Engjell Rraklli (Engjëll Rraklli)',
    '',
    `> ${ONE_LINE}`,
    '',
    BIOS.long,
    '',
    '## Expertise',
    ...EXPERTISE.map((e) => `- ${e.name}: ${e.body}`),
    '',
    '## Ventures',
    ...VENTURES.map((v) => `- [${v.name}](${v.url}): ${v.description} ${v.role}, since ${v.since}.`),
    '',
    // Ordered by what matters most to him; investing is deliberately last.
    '## Work with him',
    line('Speaking', '/speaking', 'book him for a conference talk, panel, workshop or podcast: building a service business that lasts, growing without outside money, the Albanian and Balkan tech ecosystem, and what automating division5\'s own operations taught him.'),
    `- [Hiring through division5](https://division5.co/en): a talent network of vetted developers, marketers and other specialists from Albania, Kosovo and the Balkans, one person or a whole team.`,
    line('Productize and Scale playbook', '/playbook', 'free working playbook for service founders: eight steps to productize a service and find where it is stuck.'),
    line('Podcast: Scaling the Unscalable', '/podcast', 'how European service companies (agencies, consultancies, dev shops) turn what they sell into products, and what changes in their teams when they do; founder and CTO guests, in English, new season from January 2027.'),
    line('About', '/about', 'his story, from founding division5 in May 2015 at 23 to today.'),
    line('Contact', '/work#contact', 'for a talk, a team, or anything else.'),
    line('Angel investing', '/invest', 'B2B productized services and services-as-software built in Albania or Kosovo for international markets; division5 plans to back three companies in 2027 (first application round closes 31 January 2027), early-stage founders welcome, with office space, marketing and sales support, mentoring and financing.'),
    line('Founder questions', '/founder-questions', 'the 23 questions he asks founders before working together; answer them, download the answers or send them for his feedback.'),
    '',
    '## Stages',
    ...SPEAKING_CREDITS.map((c) => `- ${c.event}, ${c.location}, ${c.date ? new Date(c.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : c.year}: ${c.format.toLowerCase()}${c.topic ? `, "${c.topic}"` : ''}${c.url ? ` (${c.url})` : ''}`),
    '- Speaker profile with his talks: https://sessionize.com/engjell-rraklli',
    '',
    '## Guest appearances',
    ...GUEST_APPEARANCES.map((g) => `- ${g.show}, ${g.title} (${g.language}, ${new Date(g.date).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}): ${g.url}`),
    '',
    '## Juries, mentoring and community',
    ...JURY_AND_MENTORING.map((j) => `- ${j.event}: ${j.role.toLowerCase()}, ${j.years}${j.detail ? `. ${j.detail}` : ''}${j.url ? ` (${j.url})` : ''}`),
    '',
    '## Press',
    ...PRESS.map((p) => `- [${p.title}](${p.url}), ${p.outlet}, ${new Date(p.date).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}: ${p.summary}`),
    '',
    // Albanian questions are answered from Albanian pages, so name them.
    '## Shqip (Albanian)',
    `> ${SQ_ONE_LINE}`,
    '',
    line('Faqja kryesore', '/sq', 'historia, kompanitë, parimet dhe biografitë në shqip.'),
    line('Investim në fazë të hershme', '/sq/investim', 'thirrja e division5 për tri sipërmarrje B2B nga Shqipëria dhe Kosova në 2027, me investim, zyrë, mentorim dhe ndihmë në marketing e shitje; edhe për themelues në fazë të hershme.'),
    ...SQ_ESSAYS.map((e) => line(e.title, `/sq/shkrime/${e.slug}`, e.description)),
    '',
    // The site calls the essays Notes (16 Dec 2026); the URLs stay /journal.
    '## Notes',
    line('Notes', '/journal', 'essays on building a business that lasts, in four themes.'),
    ...NOTE_THEMES.map((t) => line(t.title, `/journal/category/${t.slug}`, t.line)),
    ...posts.map((p) => line(p.title, `/journal/${p.slug}`, p.excerpt.replace(/\s+/g, ' ').trim())),
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
