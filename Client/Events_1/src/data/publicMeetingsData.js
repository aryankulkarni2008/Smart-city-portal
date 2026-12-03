export const OFFICIAL_FORUMS = [
  {
    id: "of-1",
    title: "Lokshahi Din – Municipal Grievance Forum",
    department: "General Administration Department",
    schedule:
      "Organized at the municipal level on the first Monday of every month, subject to the official schedule. Citizens can present grievances for review and follow-up. Please verify the actual meeting date and venue with the municipal corporation.",
    linkLabel: "Official Municipal Information",
    url: "[https://amc.gov.in/en/zone-3/](https://amc.gov.in/en/zone-3/)",
  },
  {
    id: "of-2",
    title: "Zilla Parishad Meetings",
    department: "Zilla Parishad Ahilyanagar",
    committee: "General & Standing Committees",
    schedule:
      "General and Standing Committee meeting proceedings and records are published periodically by Zilla Parishad Ahilyanagar.",
    linkLabel: "Published Meeting Proceedings",
    url: "[https://nagarzp.gov.in/en/standing-commitee-meeting-proceeding/](https://nagarzp.gov.in/en/standing-commitee-meeting-proceeding/)",
  },
];

export const CIVIC_DISCUSSION_TOPICS = [
  "Municipal grievance discussions",
  "Community development meetings",
  "Local infrastructure discussions",
  "Public awareness meetings",
  "Citizens' participation programs",
  "Neighborhood meetings",
  "Farmers' meetings",
  "Water management discussions",
  "Road and traffic discussions",
  "Environmental awareness meetings",
].map((topic, idx) => ({
  id: `cd-${idx + 1}`,
  title: `${topic} (Sample Info)`,
  category: "Public Meetings",
  description: `Sample civic participation topic card for ${topic.toLowerCase()} in Ahilyanagar. Not an officially confirmed meeting date.`,
  venue: "Civic Hall / Ward Level (Sample)",
  address: "Ahilyanagar, Maharashtra",
  organizer: "Local Civic & Citizen Group (Sample)",
  date: "2026-12-18",
  startTime: "11:00",
  endTime: "13:00",
  image: "[https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80](https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80)",
}));