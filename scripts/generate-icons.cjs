const fs = require('node:fs');
const icons = require('simple-icons');

const names = [
  'Javascript',
  'Dotnet',
  'Php',
  'Graphql',
  'Tailwindcss',
  'Vite',
  'Googleanalytics',
  'Googletagmanager',
  'Typescript',
  'Html5',
  'Sass',
  'Angular',
  'React',
  'Nextdotjs',
  'Nodedotjs',
  'Express',
  'Nestjs',
  'Python',
  'Django',
  'Mysql',
  'Postgresql',
  'Supabase',
  'Docker',
  'Git',
  'Shopify',
  'Laravel',
  'Cloudflare',
  'Hostinger',
  'N8n',
  'Mongodb',
  'Prisma',
  'Kotlin',
  'Jetpackcompose',
  'Firebase',
];
fs.mkdirSync('public/icons', { recursive: true });
for (const name of names) {
  const icon = icons[`si${name}`];
  fs.writeFileSync(
    `public/icons/${name.toLowerCase()}.svg`,
    icon.svg.replace('<path', `<path fill="#${icon.hex}"`),
  );
}
