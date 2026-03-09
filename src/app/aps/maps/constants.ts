
export const MAP_CENTER = [51.505, -0.09]

export const MAP_OPTIONS = [
  { label: "Tasks", value: "tasks" },
  { label: "Strips", value: "strips" },
  { label: "Opportunities", value: "opportunities" },
];

export const MAP_DATA: Record<string, any> = {
  tasks: {
    color: "purple",
    polygon: [
      [
        [50.50, -0.60], // SW corner
        [51.00, 0.90],  // SE corner
        [51.60, 0.60],  // NE corner
        [51.60, -0.60], // NW corner
        [51.00, -0.60]  // closing the polygon
      ],
     
    ],
  },
  strips: {
    color: "red",
    polygon: [
      [
        [51.55, -0.02],
        [51.55, 0.48],
        [51.05, -0.02],
        [51.05, -0.52],
        [51.55, -0.02]
      ],
      
    ],
  },
  opportunities: {
    color: "lime",
    polygon: [
      [61.515, -0.09],
      [45.52, -0.1],
      [100.52, -0.12],
    ],
  },
};
