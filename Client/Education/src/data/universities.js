export const UNIVERSITIES_GROUPS = [
  {
    title: "Universities in the district",
    items: [
      {
        id: "univ-1",
        name: "Mahatma Phule Krishi Vidyapeeth (MPKV), Rahuri",
        type: "State Agricultural University",
        address: "Taluka Rahuri, Ahilyanagar, Maharashtra – 413722",
        contactNumber: "+91 2426 243216",
        email: "registrar@mpkv.nic.in (official district listing)",
        description:
          "Premier agricultural university in Maharashtra offering undergraduate, postgraduate, and doctoral programs in Agricultural Science, Agricultural Engineering, Horticulture, Biotechnology, and Agri-Business Management.",
        website: "mpkv.ac.in",
      },
      {
        id: "univ-2",
        name: "Pravara Institute of Medical Sciences (PIMS), Loni",
        type: "Deemed-to-be University (Private)",
        address: "Loni BK, Taluka Rahata, Ahilyanagar District, Maharashtra – 413736",
        description:
          "Health sciences university running constituent colleges in Medicine, Dentistry, Nursing, Physiotherapy (Dr. APJ Abdul Kalam College of Physiotherapy), Biosciences & Technology, and Public Health & Social Medicine.",
      },
    ],
  },
  {
    title: "Major Affiliating Universities Governing Ahilyanagar Colleges",
    intro:
      "Most degree, engineering, law, management, pharmacy, and medical colleges within Ahilyanagar city and talukas are affiliated with one of these state universities:",
    items: [
      {
        id: "univ-3",
        name: "Savitribai Phule Pune University (SPPU), Pune",
        type: "Affiliating State University",
        description:
          "Affiliating body for most Arts, Commerce, Science, Law, Management (MBA/MCA), and traditional Engineering/Architecture colleges in Ahilyanagar (e.g., Ahmednagar College, New Arts, Commerce & Science College, IMS-CDR, Dr. Vithalrao Vikhe Patil College of Engineering, Shri Chhatrapati Shivaji Maharaj College of Engineering).",
        address: "Pune, Maharashtra (Governing University for Ahilyanagar Colleges)",
      },
      {
        id: "univ-4",
        name: "Dr. Babasaheb Ambedkar Technological University (DBATU), Lonere",
        type: "Affiliating Technological University",
        description:
          "Affiliating university for several newer private engineering, architecture, and pharmacy colleges across Ahilyanagar district.",
        address: "Lonere, Maharashtra (Governing University for Ahilyanagar District)",
      },
      {
        id: "univ-5",
        name: "Maharashtra University of Health Sciences (MUHS), Nashik",
        type: "Affiliating Health Sciences University",
        description:
          "Governing university for medical (MBBS), dental (BDS), AYUSH (Ayurveda/Homoeopathy), nursing, and physiotherapy colleges in the district (e.g., Dr. Vithalrao Vikhe Patil Foundation's Medical College & Hospital, Ahmednagar Homoeopathic Medical College).",
        address: "Nashik, Maharashtra (Governing University for Ahilyanagar District)",
      },
    ],
  },
];

export const UNIVERSITIES = UNIVERSITIES_GROUPS.flatMap((g) => g.items);
