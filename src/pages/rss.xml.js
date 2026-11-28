import rss from '@astrojs/rss';
export function GET(context){return rss({title:'1/N',description:'Research where few are looking.',site:new URL(import.meta.env.BASE_URL,context.site),items:[{title:'Science has quiet corners.',description:'The founding essay',link:'journal/why-one-over-n/'}]});}
