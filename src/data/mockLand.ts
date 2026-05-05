import type { LandPlot } from "@/types/land";

export const MOCK_PLOTS: LandPlot[] = [
  {
    id: "thram-10293",
    thramNo: "10293",
    plotId: "BAB-442",
    ownerName: "Dorji Wangchuk",
    location: "Babesa, Thimphu",
    area: "0.15 Acres",
    status: "Private",
    token: null,
    coordinates: [
      [27.4728, 89.639],
      [27.4735, 89.6402],
      [27.4729, 89.6411],
      [27.4721, 89.6403],
      [27.4728, 89.639],
    ],
    priceHistory: [
      { year: "2020", value: 110 },
      { year: "2021", value: 122 },
      { year: "2022", value: 131 },
      { year: "2023", value: 145 },
      { year: "2024", value: 158 },
    ],
    amenities: {
      nearestHospitalKm: 1.2,
      mainRoadAccess: true,
      nearestSchoolKm: 0.9,
    },
  },
  {
    id: "thram-11452",
    thramNo: "11452",
    plotId: "MOT-773",
    ownerName: "Pema Choden",
    location: "Motithang, Thimphu",
    area: "0.11 Acres",
    status: "For Sale",
    token: "BH-TRUST-2026",
    seededToken: true,
    coordinates: [
      [27.4849, 89.6209],
      [27.4857, 89.6217],
      [27.4852, 89.6228],
      [27.4843, 89.622],
      [27.4849, 89.6209],
    ],
    priceHistory: [
      { year: "2020", value: 95 },
      { year: "2021", value: 104 },
      { year: "2022", value: 116 },
      { year: "2023", value: 129 },
      { year: "2024", value: 141 },
    ],
    amenities: {
      nearestHospitalKm: 1.8,
      mainRoadAccess: true,
      nearestSchoolKm: 0.6,
    },
  },
];
