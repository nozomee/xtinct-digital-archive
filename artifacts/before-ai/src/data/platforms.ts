export type Status = "Alive" | "Archived" | "Dead";

export interface Platform {
  name: string;
  launched: number;
  peak: string;
  legacy: string;
  replacedBy: string;
  status: Status;
  category: string;
  url: string | null;
  archiveUrl: string | null;
}

export const PLATFORMS: Platform[] = [
  { name: "Stack Overflow", launched: 2008, peak: "2010–2022", legacy: "Taught a generation that expertise is a gift, not a product.", replacedBy: "ChatGPT, Copilot", status: "Alive", category: "Dev", url: "https://stackoverflow.com", archiveUrl: null },
  { name: "Wikipedia", launched: 2001, peak: "2006–2020", legacy: "Proved collective human knowledge could outpace any institution.", replacedBy: "AI summaries", status: "Alive", category: "Knowledge", url: "https://wikipedia.org", archiveUrl: null },
  { name: "Notepad++", launched: 2003, peak: "2005–2018", legacy: "The editor for people who believed software should just work.", replacedBy: "VS Code, Cursor", status: "Alive", category: "Dev", url: "https://notepad-plus-plus.org", archiveUrl: null },
  { name: "Winamp", launched: 1997, peak: "1999–2007", legacy: "Made music a personal statement. Skins were identity.", replacedBy: "Spotify", status: "Archived", category: "Media", url: "https://winamp.com", archiveUrl: "https://web.archive.org/web/20050101000000*/winamp.com" },
  { name: "Yahoo Messenger", launched: 1998, peak: "2000–2012", legacy: "The original instant messaging rituals — nudges, buzzes, emoticons.", replacedBy: "WhatsApp, Slack", status: "Dead", category: "Comms", url: null, archiveUrl: "https://web.archive.org/web/20050101000000*/messenger.yahoo.com" },
  { name: "Dreamweaver", launched: 1997, peak: "2000–2015", legacy: "Democratized web design before 'no-code' was a term.", replacedBy: "Webflow, Framer", status: "Alive", category: "Dev", url: "https://adobe.com/products/dreamweaver.html", archiveUrl: null },
  { name: "Adobe Flash", launched: 1996, peak: "1998–2012", legacy: "Flash was the internet's creative playground. Nothing replaced it fully.", replacedBy: "HTML5, WebGL", status: "Dead", category: "Creative", url: null, archiveUrl: "https://web.archive.org/web/20100101000000*/adobe.com/products/flash" },
  { name: "DeviantArt", launched: 2000, peak: "2003–2015", legacy: "The largest canvas for digital art before algorithms curated everything.", replacedBy: "Instagram, Midjourney", status: "Alive", category: "Creative", url: "https://deviantart.com", archiveUrl: null },
  { name: "Reddit", launched: 2005, peak: "2012–2022", legacy: "The last great gathering of human expertise in threaded form.", replacedBy: "AI chatbots, Discord", status: "Alive", category: "Community", url: "https://reddit.com", archiveUrl: null },
  { name: "Yahoo Answers", launched: 2005, peak: "2008–2018", legacy: "Chaotic, human, absurd — and strangely wonderful.", replacedBy: "Quora, ChatGPT", status: "Dead", category: "Knowledge", url: null, archiveUrl: "https://web.archive.org/web/20150101000000*/answers.yahoo.com" },
  { name: "GeoCities", launched: 1994, peak: "1997–2007", legacy: "Blinking text, MIDI music, and pure human expression.", replacedBy: "WordPress, Squarespace", status: "Dead", category: "Creative", url: null, archiveUrl: "https://web.archive.org/web/20081026015923*/geocities.com" },
  { name: "cPanel Hosting", launched: 1996, peak: "2000–2016", legacy: "Where self-taught developers learned to host their dreams.", replacedBy: "Vercel, Railway", status: "Archived", category: "Dev", url: "https://cpanel.net", archiveUrl: null },
  { name: "Digg", launched: 2004, peak: "2006–2010", legacy: "The original social news aggregator that proved the crowd could curate.", replacedBy: "Reddit, Twitter", status: "Archived", category: "Community", url: "https://digg.com", archiveUrl: "https://web.archive.org/web/20080101000000*/digg.com" },
  { name: "MySpace", launched: 2003, peak: "2005–2009", legacy: "Everyone had a profile song. HTML customization taught a generation to code.", replacedBy: "Facebook, Instagram", status: "Archived", category: "Community", url: "https://myspace.com", archiveUrl: "https://web.archive.org/web/20070101000000*/myspace.com" },
  { name: "Last.fm", launched: 2002, peak: "2006–2014", legacy: "Scrobbling made music taste into a social identity before algorithms did.", replacedBy: "Spotify Wrapped", status: "Alive", category: "Media", url: "https://last.fm", archiveUrl: null },
  { name: "Tumblr", launched: 2007, peak: "2012–2018", legacy: "The creative microblogging platform that raised a generation of artists and writers.", replacedBy: "Twitter, Instagram", status: "Alive", category: "Creative", url: "https://tumblr.com", archiveUrl: null },
  { name: "Newgrounds", launched: 1995, peak: "2000–2010", legacy: "Birthed Flash animation and indie games decades before the app store.", replacedBy: "YouTube, Steam", status: "Alive", category: "Creative", url: "https://newgrounds.com", archiveUrl: null },
  { name: "ICQ", launched: 1996, peak: "1998–2005", legacy: "The very first mainstream instant messenger. The 'uh-oh' sound of connection.", replacedBy: "WhatsApp, Telegram", status: "Archived", category: "Comms", url: "https://icq.com", archiveUrl: "https://web.archive.org/web/20030101000000*/icq.com" },
  { name: "Hotmail", launched: 1996, peak: "1997–2008", legacy: "The first free web-based email that made the internet personal for millions.", replacedBy: "Gmail, Outlook", status: "Archived", category: "Comms", url: "https://outlook.com", archiveUrl: "https://web.archive.org/web/20010101000000*/hotmail.com" },
  { name: "AltaVista", launched: 1995, peak: "1997–2003", legacy: "Before Google, this was how you searched. It felt like magic.", replacedBy: "Google", status: "Dead", category: "Knowledge", url: null, archiveUrl: "https://web.archive.org/web/20010101000000*/altavista.com" },
];

export const CATEGORIES = ["All", "Dev", "Knowledge", "Community", "Creative", "Media", "Comms"];
