
export const municipality = {
  name: "Victor Khanye Local Municipality",
  province: "Mpumalanga",
  country: "South Africa",
  demonstrationArea: "Delmas",
  status: "Demonstration environment"
};

export const serviceCategories = [
  {
    id: "electricity",
    name: "Electricity",
    icon: "⚡",
    description: "Electricity infrastructure and service incidents"
  },
  {
    id: "water",
    name: "Water",
    icon: "💧",
    description: "Water supply and infrastructure incidents"
  }
];

export const demoIncidents = [
  {
    id: "DEMO-001",
    category: "Electricity",
    title: "Electricity service incident example",
    location: "Delmas demonstration area",
    priority: "Medium",
    status: "Sample record",
    date: "2026-12-15"
  },
  {
    id: "DEMO-002",
    category: "Water",
    title: "Water supply incident example",
    location: "Victor Khanye demonstration area",
    priority: "High",
    status: "Sample record",
    date: "2026-12-16"
  },
  {
    id: "DEMO-003",
    category: "Electricity",
    title: "Infrastructure maintenance example",
    location: "Delmas demonstration area",
    priority: "Low",
    status: "Sample record",
    date: "2026-12-17"
  }
];

export const demoStatistics = {
  incidents: demoIncidents.length,
  electricityRecords: demoIncidents.filter(
    (incident) => incident.category === "Electricity"
  ).length,
  waterRecords: demoIncidents.filter(
    (incident) => incident.category === "Water"
  ).length,
  resolvedRecords: 0,
  demonstrationOnly: true
};

export const demoAnnouncements = [
  {
    id: "NOTICE-001",
    title: "AquaGrid Nexus prototype launched",
    message:
      "The platform is being developed as a demonstration of connected municipal infrastructure management.",
    date: "2026-12-20"
  }
];
