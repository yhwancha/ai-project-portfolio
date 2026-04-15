import { Client } from '@notionhq/client';

const notion = new Client({
  auth: process.env.NOTION_TOKEN,
});

export async function getProjects() {
  const response = await notion.databases.query({
    database_id: process.env.NOTION_DATABASE_ID,
    sorts: [
      {
        property: 'Date',
        direction: 'descending',
      },
    ],
  });

  return response.results.map((page) => {
    const props = page.properties;

    return {
      id: page.id,
      title: props.Name?.title?.[0]?.plain_text ?? '',
      description: props.Description?.rich_text?.[0]?.plain_text ?? '',
      url: props.URL?.url ?? '',
      github: props.GitHub?.rich_text?.[0]?.plain_text ?? '',
      thumbnail: props.Thumbnail?.select?.name ?? '',
      technologies: props.Technologies?.multi_select?.map((t) => t.name) ?? [],
      status: props.Status?.status?.name ?? '',
      date: props.Date?.date?.start ?? '',
    };
  });
}
