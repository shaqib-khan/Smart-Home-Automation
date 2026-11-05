// Tremor Chart Utilities & Helpers with NEXUS Nature Palette
// Official Palette: #F6E2E9 (Soft Pink) / #FEFAF3 (Warm Cream) / #B8CFB3 (Sage) / #84A282 (Olive)

export const AvailableChartColors = [
  "olive",
  "sage",
  "pink",
  "cream",
  "amber",
  "rose",
  "forest",
  "cyan",
  "blue"
];

export const colorMap = {
  olive: {
    bg: "bg-[#84A282]",
    stroke: "stroke-[#84A282]",
    fill: "fill-[#84A282]",
    text: "text-[#84A282]",
    hex: "#84A282"
  },
  sage: {
    bg: "bg-[#B8CFB3]",
    stroke: "stroke-[#B8CFB3]",
    fill: "fill-[#B8CFB3]",
    text: "text-[#B8CFB3]",
    hex: "#B8CFB3"
  },
  pink: {
    bg: "bg-[#F6E2E9]",
    stroke: "stroke-[#E4B8C6]",
    fill: "fill-[#F6E2E9]",
    text: "text-[#C0687B]",
    hex: "#F6E2E9"
  },
  cream: {
    bg: "bg-[#FEFAF3]",
    stroke: "stroke-[#E6DFC8]",
    fill: "fill-[#FEFAF3]",
    text: "text-[#84A282]",
    hex: "#FEFAF3"
  },
  amber: {
    bg: "bg-[#C4974E]",
    stroke: "stroke-[#C4974E]",
    fill: "fill-[#C4974E]",
    text: "text-[#C4974E]",
    hex: "#C4974E"
  },
  rose: {
    bg: "bg-[#C0687B]",
    stroke: "stroke-[#C0687B]",
    fill: "fill-[#C0687B]",
    text: "text-[#C0687B]",
    hex: "#C0687B"
  },
  forest: {
    bg: "bg-[#304638]",
    stroke: "stroke-[#3D5847]",
    fill: "fill-[#304638]",
    text: "text-[#B8CFB3]",
    hex: "#304638"
  },
  // Backward compatibility aliases mapped to official palette
  cyan: {
    bg: "bg-[#84A282]",
    stroke: "stroke-[#84A282]",
    fill: "fill-[#84A282]",
    text: "text-[#84A282]",
    hex: "#84A282"
  },
  blue: {
    bg: "bg-[#B8CFB3]",
    stroke: "stroke-[#B8CFB3]",
    fill: "fill-[#B8CFB3]",
    text: "text-[#B8CFB3]",
    hex: "#B8CFB3"
  },
  purple: {
    bg: "bg-[#E4B8C6]",
    stroke: "stroke-[#C0687B]",
    fill: "fill-[#F6E2E9]",
    text: "text-[#C0687B]",
    hex: "#F6E2E9"
  },
  emerald: {
    bg: "bg-[#84A282]",
    stroke: "stroke-[#6A8A68]",
    fill: "fill-[#84A282]",
    text: "text-[#84A282]",
    hex: "#84A282"
  },
  indigo: {
    bg: "bg-[#304638]",
    stroke: "stroke-[#84A282]",
    fill: "fill-[#304638]",
    text: "text-[#B8CFB3]",
    hex: "#304638"
  },
  violet: {
    bg: "bg-[#E4B8C6]",
    stroke: "stroke-[#C0687B]",
    fill: "fill-[#F6E2E9]",
    text: "text-[#C0687B]",
    hex: "#F6E2E9"
  }
};

export function getColorClassName(color, type = "bg") {
  const item = colorMap[color] || colorMap.olive;
  return item[type] || item.bg;
}

export function constructCategoryColors(categories = [], colors = AvailableChartColors) {
  const categoryColors = new Map();
  categories.forEach((category, idx) => {
    categoryColors.set(category, colors[idx % colors.length]);
  });
  return categoryColors;
}

export function getYAxisDomain(autoMinValue = false, minValue, maxValue) {
  const min = minValue !== undefined ? minValue : autoMinValue ? "auto" : 0;
  const max = maxValue !== undefined ? maxValue : "auto";
  return [min, max];
}

export function hasOnlyOneValueForKey(data = [], key) {
  let count = 0;
  for (const item of data) {
    if (item && item[key] !== undefined && item[key] !== null) {
      count++;
      if (count > 1) return false;
    }
  }
  return count === 1;
}

export function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}
