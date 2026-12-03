export const CATEGORIES = [
  "Ganesh Festival",
  "Navratri",
  "Diwali Events",
  "Cultural Programs",
  "Shiv Jayanti",
  "Public Meetings",
  "Sports Competitions",
  "Marathon Events",
  "Blood Donation Camps",
  "Health Camps",
  "Educational Seminars",
  "Job Fairs",
  "Government Events",
  "Exhibitions",
  "Concerts",
  "Local Competitions",
  "Workshops",
  "Religious Events",
];

const CATEGORY_VENUES = {
  "Ganesh Festival": [
    "Old Maliwada Road, Maliwada, Ahilyanagar",
    "Pipeline Road, Savedi, Ahilyanagar",
    "Delhi Gate Road, Sarjepura, Ahilyanagar",
    "Siddhatek, Karjat Taluka, Ahilyanagar",
  ],
  "Navratri": [
    "Mohate, Pathardi Taluka, Ahilyanagar",
    "Bhagat Wada, Burhan Nagar, Ahilyanagar",
    "L&T Road, MIDC Nagapur, Ahilyanagar",
    "Simla Colony, Savedi, Ahilyanagar",
  ],
  "Diwali Events": [
    "Miskin Nagar, Savedi, Ahilyanagar",
    "Ganga Udyan Road, Savedi, Ahilyanagar",
    "Delhi Gate Area, Ahilyanagar",
    "Ahilyanagar–Daund Road, Arangaon",
  ],
  "Cultural Programs": [
    "Chhatrapati Shivaji Maharaj Natyagruha, Ahilyanagar",
    "Station Road Cultural Hall, Ahilyanagar",
  ],
  "Shiv Jayanti": [
    "Chhatrapati Shivaji Maharaj Chowk, Ahilyanagar",
    "Delhi Gate Chowk, Ahilyanagar",
  ],
  "Public Meetings": [
    "Ahilyanagar Municipal Corporation Hall, Ahilyanagar",
    "Zilla Parishad Auditorium, Ahilyanagar",
  ],
  "Sports Competitions": [
    "Mahatma Phule Krida Sankul, Ahilyanagar",
    "Police Parade Ground, Ahilyanagar",
  ],
  "Marathon Events": [
    "Station Road Start Point, Ahilyanagar",
    "Savedi Pipeline Road Circuit, Ahilyanagar",
  ],
  "Blood Donation Camps": [
    "Civil Hospital Campus, Ahilyanagar",
    "Savedi Community Hall, Ahilyanagar",
  ],
  "Health Camps": [
    "Maliwada Civic Health Center, Ahilyanagar",
    "Kedgaon Community Clinic, Ahilyanagar",
  ],
  "Educational Seminars": [
    "New Arts, Commerce & Science College Hall, Ahilyanagar",
    "Smart City Seminar Hall, Ahilyanagar",
  ],
  "Job Fairs": [
    "MIDC Skill Development Center, Ahilyanagar",
    "Station Road Convention Center, Ahilyanagar",
  ],
  "Government Events": [
    "Collectorate Conference Hall, Ahilyanagar",
    "Municipal Civic Plaza, Ahilyanagar",
  ],
  "Exhibitions": [
    "Market Yard Exhibition Ground, Ahilyanagar",
    "Savedi Town Hall, Ahilyanagar",
  ],
  "Concerts": [
    "Open Air Amphitheatre, Ahilyanagar",
    "Mahatma Phule Ground, Ahilyanagar",
  ],
  "Local Competitions": [
    "Municipal Library Hall, Ahilyanagar",
    "Premdan Chowk Community Hall, Ahilyanagar",
  ],
  "Workshops": [
    "Smart City Innovation Hub, Ahilyanagar",
    "Savedi Training Center, Ahilyanagar",
  ],
  "Religious Events": [
    "Kedareshwar Mandir Vicinity, Ahilyanagar",
    "Anand Nagar Mandir, Ahilyanagar",
  ],
};

// Topic-matched image pools per category (each event in a category cycles through multiple distinct photos)
const CATEGORY_IMAGE_POOLS = {
  "Ganesh Festival": [
    "https://media.easemytrip.com/media/Blog/India/638608843781415029/638608843781415029SyjdJa.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/4/4d/Dahi_Handi.JPG?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    "https://cdn.britannica.com/53/263653-050-37A84AA1/diwali-hindu-festival-of-lights-celebration.jpg",
  ],
  "Navratri": [
    "https://th-i.thgim.com/public/incoming/4rvwc4/article70092757.ece/alternates/FREE_1200/GARBA%20DANDIYA%20DANCE%20GUJRAJ%20ASSOCIATION%20NAVARATRI%20FESTIVAL_20.jpg",
    "https://static.toiimg.com/thumb/imgsize-23456,msid-68063208,width-600,resizemode-4/68063208.jpg",
    "https://ddnews.gov.in/wp-content/uploads/2026/03/20260326308L-1024x731.jpg",
  ],
  "Diwali Events": [
    "https://cdn.britannica.com/53/263653-050-37A84AA1/diwali-hindu-festival-of-lights-celebration.jpg",
    "https://static.toiimg.com/thumb/msid-120239268,width-400,resizemode-4/Bhandaras-temple-visits-mark-Hanuman-Jayanti-celebrations-in-Prayagraj.jpg",
    "https://media.easemytrip.com/media/Blog/India/638608843781415029/638608843781415029SyjdJa.jpg",
  ],
  "Cultural Programs": [
    "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRsziQW83n7wggf1Hj1mDuSGY8LsVxNCKixpgpLnW1XgxdKVGynu_FDd869bJPLt4pLOxWOKY9mmNRuCxU",
    "https://static.toiimg.com/thumb/imgsize-23456,msid-68063208,width-600,resizemode-4/68063208.jpg",
    "https://th-i.thgim.com/public/incoming/4rvwc4/article70092757.ece/alternates/FREE_1200/GARBA%20DANDIYA%20DANCE%20GUJRAJ%20ASSOCIATION%20NAVARATRI%20FESTIVAL_20.jpg",
  ],
  "Shiv Jayanti": [
    "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSkILxg6m3TWOV6EYzFzxHq3E-c2mdYAz6jfXIyxvkHjlN6-uQxpKBL9yj1Uj31TFBkzB80XNbRaY8v6Dc",
    "https://images.indianexpress.com/2020/02/shiv-jayanti-2-1.jpeg",
    "https://ddnews.gov.in/wp-content/uploads/2026/03/20260326308L-1024x731.jpg",
  ],
  "Public Meetings": [
    "https://www.bjp.org/files/photo-gallery/Amit%20Shah%20addressing%20public%20meetings%20in%20Telangana.%20%282%29.jpg",
    "https://images.indianexpress.com/2020/02/shiv-jayanti-2-1.jpeg",
    "https://kotasports.com/img/gully-cricket-1600.webp",
  ],
  "Sports Competitions": [
    "https://kotasports.com/img/gully-cricket-1600.webp",
    "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRfv-sZW7wqQj_JuebIxQHz86T53TgLhL4PWSVTWap9MaP2wTKwIkSob-5z5Qmf7i84gf9gjRRnI3rYPLc",
    "https://upload.wikimedia.org/wikipedia/commons/4/4d/Dahi_Handi.JPG?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
  ],
  "Marathon Events": [
    "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRfv-sZW7wqQj_JuebIxQHz86T53TgLhL4PWSVTWap9MaP2wTKwIkSob-5z5Qmf7i84gf9gjRRnI3rYPLc",
    "https://kotasports.com/img/gully-cricket-1600.webp",
    "https://www.bjp.org/files/photo-gallery/Amit%20Shah%20addressing%20public%20meetings%20in%20Telangana.%20%282%29.jpg",
  ],
  "Blood Donation Camps": [
    "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTUZZwSOPcgUSRQGOX5Me_THVl0b9X0VnrZlO5YoLIfKQpCRN4TEJupSYQLavMIGHa7rbYAkh13xwLKTb0",
    "https://www.bjp.org/files/photo-gallery/Amit%20Shah%20addressing%20public%20meetings%20in%20Telangana.%20%282%29.jpg",
    "https://static.toiimg.com/thumb/msid-120239268,width-400,resizemode-4/Bhandaras-temple-visits-mark-Hanuman-Jayanti-celebrations-in-Prayagraj.jpg",
  ],
  "Health Camps": [
    "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTUZZwSOPcgUSRQGOX5Me_THVl0b9X0VnrZlO5YoLIfKQpCRN4TEJupSYQLavMIGHa7rbYAkh13xwLKTb0",
    "https://www.bjp.org/files/photo-gallery/Amit%20Shah%20addressing%20public%20meetings%20in%20Telangana.%20%282%29.jpg",
    "https://static.toiimg.com/thumb/imgsize-23456,msid-68063208,width-600,resizemode-4/68063208.jpg",
  ],
  "Educational Seminars": [
    "https://www.bjp.org/files/photo-gallery/Amit%20Shah%20addressing%20public%20meetings%20in%20Telangana.%20%282%29.jpg",
    "https://static.toiimg.com/thumb/imgsize-23456,msid-68063208,width-600,resizemode-4/68063208.jpg",
    "https://kotasports.com/img/gully-cricket-1600.webp",
  ],
  "Job Fairs": [
    "https://www.bjp.org/files/photo-gallery/Amit%20Shah%20addressing%20public%20meetings%20in%20Telangana.%20%282%29.jpg",
    "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRsziQW83n7wggf1Hj1mDuSGY8LsVxNCKixpgpLnW1XgxdKVGynu_FDd869bJPLt4pLOxWOKY9mmNRuCxU",
    "https://kotasports.com/img/gully-cricket-1600.webp",
  ],
  "Government Events": [
    "https://www.bjp.org/files/photo-gallery/Amit%20Shah%20addressing%20public%20meetings%20in%20Telangana.%20%282%29.jpg",
    "https://images.indianexpress.com/2020/02/shiv-jayanti-2-1.jpeg",
    "https://ddnews.gov.in/wp-content/uploads/2026/03/20260326308L-1024x731.jpg",
  ],
  "Exhibitions": [
    "https://static.toiimg.com/thumb/imgsize-23456,msid-68063208,width-600,resizemode-4/68063208.jpg",
    "https://cdn.britannica.com/53/263653-050-37A84AA1/diwali-hindu-festival-of-lights-celebration.jpg",
    "https://th-i.thgim.com/public/incoming/4rvwc4/article70092757.ece/alternates/FREE_1200/GARBA%20DANDIYA%20DANCE%20GUJRAJ%20ASSOCIATION%20NAVARATRI%20FESTIVAL_20.jpg",
  ],
  "Concerts": [
    "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRsziQW83n7wggf1Hj1mDuSGY8LsVxNCKixpgpLnW1XgxdKVGynu_FDd869bJPLt4pLOxWOKY9mmNRuCxU",
    "https://th-i.thgim.com/public/incoming/4rvwc4/article70092757.ece/alternates/FREE_1200/GARBA%20DANDIYA%20DANCE%20GUJRAJ%20ASSOCIATION%20NAVARATRI%20FESTIVAL_20.jpg",
    "https://media.easemytrip.com/media/Blog/India/638608843781415029/638608843781415029SyjdJa.jpg",
  ],
  "Local Competitions": [
    "https://upload.wikimedia.org/wikipedia/commons/4/4d/Dahi_Handi.JPG?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    "https://kotasports.com/img/gully-cricket-1600.webp",
    "https://static.toiimg.com/thumb/imgsize-23456,msid-68063208,width-600,resizemode-4/68063208.jpg",
  ],
  "Workshops": [
    "https://static.toiimg.com/thumb/imgsize-23456,msid-68063208,width-600,resizemode-4/68063208.jpg",
    "https://www.bjp.org/files/photo-gallery/Amit%20Shah%20addressing%20public%20meetings%20in%20Telangana.%20%282%29.jpg",
    "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRfv-sZW7wqQj_JuebIxQHz86T53TgLhL4PWSVTWap9MaP2wTKwIkSob-5z5Qmf7i84gf9gjRRnI3rYPLc",
  ],
  "Religious Events": [
    "https://ddnews.gov.in/wp-content/uploads/2026/03/20260326308L-1024x731.jpg",
    "https://static.toiimg.com/thumb/msid-120239268,width-400,resizemode-4/Bhandaras-temple-visits-mark-Hanuman-Jayanti-celebrations-in-Prayagraj.jpg",
    "https://media.easemytrip.com/media/Blog/India/638608843781415029/638608843781415029SyjdJa.jpg",
  ],
};

const EVENT_TOPICS = [
  "Morning Community Gathering",
  "Heritage & Culture Showcase",
  "Citizen Awareness Session",
  "Evening Cultural Program",
  "Neighborhood Mandal Meet",
  "Youth & Student Participation",
  "Public Welfare Drive",
  "Regional Talent Meet",
  "Weekend Civic Assembly",
  "Seasonal Festival Program",
];

function createEventsList() {
  const result = [];

  CATEGORIES.forEach((category, catIndex) => {
    const venues = CATEGORY_VENUES[category] || ["Ahilyanagar, Maharashtra"];
    const pool = CATEGORY_IMAGE_POOLS[category] || [
      "https://www.bjp.org/files/photo-gallery/Amit%20Shah%20addressing%20public%20meetings%20in%20Telangana.%20%282%29.jpg",
    ];

    for (let i = 0; i < 10; i++) {
      const month = ((catIndex + i) % 12) + 1;
      const day = ((i * 2 + catIndex) % 27) + 1;
      const year = month === 12 && day < 3 ? "2026" : month <= 11 ? "2026" : "2027";
      const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const venue = venues[i % venues.length];
      const isFeatured = category === "Shiv Jayanti" && i === 0;

      result.push({
        id: `evt-${catIndex + 1}-${i + 1}`,
        title: isFeatured
          ? "AHILYANAGAR SHIV JAYANTI FESTIVAL 2026"
          : `${category} – ${EVENT_TOPICS[i]} #${i + 1}`,
        tagline: isFeatured ? "The District's Grandest Commemoration" : undefined,
        category,
        description: isFeatured
          ? "Experience a grand celebration of Chhatrapati Shivaji Maharaj's legacy, featuring traditional cultural performances, a spectacular procession and 52 Dhol-Tasha Pathaks."
          : `Community gathering and civic activity for ${category} across Ahilyanagar.`,
        date: isFeatured ? "2027-02-19" : dateStr,
        startTime: isFeatured ? "08:00" : i % 2 === 0 ? "09:30" : "17:30",
        endTime: isFeatured ? "21:30" : i % 2 === 0 ? "12:30" : "21:00",
        venue,
        address: `${venue}, Maharashtra`,
        organizer: isFeatured
          ? "Ahilyanagar Shiv Jayanti Utsav Samiti"
          : `Ahilyanagar Civic & Mandal Group ${i + 1}`,
        image: isFeatured ? pool[0] : pool[i % pool.length],
        featured: isFeatured,
      });
    }
  });

  return result;
}

export const INITIAL_EVENTS = createEventsList();

export function getEventStatus(dateStr) {
  if (!dateStr) return "Upcoming";
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const evDate = new Date(dateStr);
  evDate.setHours(0, 0, 0, 0);

  if (isNaN(evDate.getTime())) return "Upcoming";
  if (evDate.getTime() === today.getTime()) return "Ongoing";
  return evDate > today ? "Upcoming" : "Completed";
}

export function getMapsDirectionsUrl(address, placeName = "") {
  const query = encodeURIComponent(placeName ? `${placeName}, ${address}` : address);
  return `https://www.google.com/maps/dir/?api=1&destination=${query}`;
}

export function downloadICS(event) {
  const cleanDate = (event.date || "2027-02-19").replace(/-/g, "");
  const start = `${(event.startTime || "09:00").replace(":", "")}00`;
  const end = `${(event.endTime || "18:00").replace(":", "")}00`;

  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ahilyanagar Smart City//Events Module//EN",
    "BEGIN:VEVENT",
    `UID:${event.id}@ahilyanagar-events`,
    `DTSTAMP:${cleanDate}T000000Z`,
    `DTSTART:${cleanDate}T${start}`,
    `DTEND:${cleanDate}T${end}`,
    `SUMMARY:${event.title}`,
    `LOCATION:${event.venue ? `${event.venue}, ` : ""}${event.address || "Ahilyanagar, Maharashtra"}`,
    `DESCRIPTION:${(event.description || "").replace(/\r?\n/g, " ")}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute(
    "download",
    `${(event.title || "event").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.ics`
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}