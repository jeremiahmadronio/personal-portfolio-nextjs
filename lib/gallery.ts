export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  gradient: string;
  image: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "egov-awarding",
    title: "Top 30 Finalists Awarding",
    category: "Hackathon",
    caption:
      "Team Fakebitz receiving the Top 30 Finalist grant at eGovPH Hackathon 2026.",
    gradient: "linear-gradient(135deg, #062035 0%, #0e476e 100%)",
    image: "/gallery/gallery-03.jpg",
  },
  {
    id: "egov-team-backdrop",
    title: "eGovPH Hackathon 2026",
    category: "Event",
    caption:
      "On site with Team Fakebitz at the Collaborative Solutions for a Better Philippines event.",
    gradient: "linear-gradient(135deg, #0e476e 0%, #1c6ca1 100%)",
    image: "/gallery/gallery-02.jpg",
  },
  {
    id: "serbisyoko-presentation",
    title: "SerbisyoKo System Demo",
    category: "Project Demo",
    caption:
      "Presenting the Barangay Ugong service management platform to local officials.",
    gradient: "linear-gradient(135deg, #89c2e6 0%, #4e9bc9 100%)",
    image: "/gallery/gallery-05.jpg",
  },
  {
    id: "egov-launch-dinner",
    title: "eGov AI Launch Gathering",
    category: "Community",
    caption:
      "Connecting with fellow builders and mentors during the ceremonial launch dinner.",
    gradient: "linear-gradient(135deg, #082b47 0%, #175c8c 100%)",
    image: "/gallery/gallery-04.jpg",
  },
  {
    id: "sti-ai-seminar",
    title: "AI for Software Dev Seminar",
    category: "Learning",
    caption:
      "STI College Novaliches seminar on AI in software development and tech career paths.",
    gradient: "linear-gradient(135deg, #e5ebf1 0%, #c6daea 100%)",
    image: "/gallery/gallery-06.jpg",
  },
  {
    id: "team-fakebitz-badges",
    title: "Team Fakebitz Badges",
    category: "Behind the Scenes",
    caption:
      "Official hackathon passes lined up before pitching our solution.",
    gradient: "linear-gradient(135deg, #b8e0f8 0%, #7ec2ea 100%)",
    image: "/gallery/gallery-01.jpg",
  },
];
