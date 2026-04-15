/**
 * Notion 데이터베이스에 프로젝트 데이터를 추가하는 스크립트
 * 실행: node scripts/seed-notion.js
 *
 * DB 필드 타입:
 *   Name        → title
 *   Description → rich_text
 *   URL         → url
 *   GitHub      → rich_text
 *   Thumbnail   → select (select 옵션 이름으로 저장)
 *   Technologies→ multi_select
 *   Status      → status
 *   Date        → date
 */

const { Client } = require('@notionhq/client');
const fs = require('fs');
const path = require('path');

// .env.local 파싱
const envPath = path.join(__dirname, '..', '.env.local');
const envContent = fs.readFileSync(envPath, 'utf-8');
envContent.split('\n').forEach(line => {
  const [key, ...rest] = line.split('=');
  if (key && rest.length) process.env[key.trim()] = rest.join('=').trim();
});

const notion = new Client({ auth: process.env.NOTION_TOKEN });
const DATABASE_ID = process.env.NOTION_DATABASE_ID;

const projects = [
  {
    title: "Promptify",
    description: "AI Prompt Generator that transforms project ideas into ready-to-use prompts for AI coding tools like v0.dev, Cursor.ai, and GPT Engineer. Features smart analysis, tool matching, and custom prompt generation.",
    url: "https://promptify-amber.vercel.app/",
    github: "https://github.com/yhwancha/promptify",
    thumbnail: "ai-prompt",
    technologies: ["Next.js", "React", "AI/ML", "Vercel"],
    status: "Done",
    date: "2024-01-01",
  },
  {
    title: "PromptSnap",
    description: "YouTube video frame extraction tool that generates AI prompts for recreating original videos. Users input YouTube URLs, extract representative frames, and receive prompts to regenerate videos using those frames as reference images.",
    url: "https://prompt-snap.vercel.app/",
    github: "https://github.com/yhwancha/promptsnap",
    thumbnail: "video-ai",
    technologies: ["Next.js", "React", "YouTube API", "Computer Vision", "Vercel"],
    status: "Done",
    date: "2024-01-15",
  },
];

async function deleteEmptyRecords() {
  const res = await notion.databases.query({ database_id: DATABASE_ID });
  for (const page of res.results) {
    const title = page.properties.Name?.title?.[0]?.plain_text ?? '';
    if (!title) {
      await notion.pages.update({ page_id: page.id, archived: true });
      console.log(`🗑  Deleted empty record: ${page.id}`);
    }
  }
}

async function seedNotion() {
  console.log('Cleaning up empty records...');
  await deleteEmptyRecords();

  console.log(`\nSeeding ${projects.length} projects to Notion...`);

  for (const project of projects) {
    try {
      const properties = {
        Name: {
          title: [{ text: { content: project.title } }],
        },
        Description: {
          rich_text: [{ text: { content: project.description } }],
        },
        URL: { url: project.url || null },
        GitHub: {
          rich_text: project.github ? [{ text: { content: project.github } }] : [],
        },
        Technologies: {
          multi_select: project.technologies.map(name => ({ name })),
        },
        Status: {
          status: { name: project.status },
        },
        Date: {
          date: { start: project.date },
        },
      };

      // Thumbnail은 select 타입이므로 값이 있을 때만 추가
      if (project.thumbnail) {
        properties.Thumbnail = { select: { name: project.thumbnail } };
      }

      await notion.pages.create({
        parent: { database_id: DATABASE_ID },
        properties,
      });
      console.log(`✓ Added: ${project.title}`);
    } catch (e) {
      console.error(`✗ Failed: ${project.title} —`, e.message);
    }
  }

  console.log('\nDone!');
}

seedNotion();
