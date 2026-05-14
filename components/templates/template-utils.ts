import type {
  CustomizationSettings,
  FontFamily,
  Margin,
  Spacing,
  TextSize,
} from "@/types/cv";

const FONT_CLASSES: Record<FontFamily, string> = {
  inter: "font-cv-inter",
  geist: "font-cv-geist",
  georgia: "font-cv-georgia",
  merriweather: "font-cv-merriweather",
  roboto: "font-cv-roboto",
  playfair: "font-cv-playfair",
};

const TEXT_SIZE: Record<TextSize, string> = {
  sm: "text-[11px] leading-[1.55]",
  md: "text-[12px] leading-[1.6]",
  lg: "text-[13px] leading-[1.7]",
};

const SECTION_GAP: Record<Spacing, string> = {
  compact: "space-y-3",
  comfortable: "space-y-4",
  spacious: "space-y-6",
};

const ITEM_GAP: Record<Spacing, string> = {
  compact: "space-y-1.5",
  comfortable: "space-y-2.5",
  spacious: "space-y-3.5",
};

const PAGE_PADDING: Record<Margin, string> = {
  narrow: "p-[12mm]",
  normal: "p-[16mm]",
  wide: "p-[20mm]",
};

export interface TemplateStyles {
  fontClass: string;
  textSize: string;
  sectionGap: string;
  itemGap: string;
  pagePadding: string;
  primary: string;
}

export function getTemplateStyles(c: CustomizationSettings): TemplateStyles {
  return {
    fontClass: FONT_CLASSES[c.fontFamily] ?? FONT_CLASSES.inter,
    textSize: TEXT_SIZE[c.textSize] ?? TEXT_SIZE.md,
    sectionGap: SECTION_GAP[c.spacing] ?? SECTION_GAP.comfortable,
    itemGap: ITEM_GAP[c.spacing] ?? ITEM_GAP.comfortable,
    pagePadding: PAGE_PADDING[c.margin] ?? PAGE_PADDING.normal,
    primary: c.primaryColor || "#2563eb",
  };
}
