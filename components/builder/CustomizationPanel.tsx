"use client";

import { Paintbrush } from "lucide-react";

import { Select, Label } from "@/components/ui/input";
import { useCVStore } from "@/store/cv-store";
import type {
  FontFamily,
  Margin,
  Spacing,
  TextSize,
} from "@/types/cv";
import { cn } from "@/utils/cn";

const FONTS: { value: FontFamily; label: string }[] = [
  { value: "inter", label: "Inter (Sans)" },
  { value: "roboto", label: "Roboto (Sans)" },
  { value: "georgia", label: "Georgia (Serif)" },
  { value: "merriweather", label: "Merriweather (Serif)" },
  { value: "playfair", label: "Playfair Display (Serif)" },
];

const COLOR_PRESETS = [
  "#0f172a",
  "#2563eb",
  "#0ea5e9",
  "#7c3aed",
  "#ec4899",
  "#dc2626",
  "#16a34a",
  "#0d9488",
  "#d97706",
];

const TEXT_SIZES: { value: TextSize; label: string }[] = [
  { value: "sm", label: "Small" },
  { value: "md", label: "Medium" },
  { value: "lg", label: "Large" },
];

const SPACINGS: { value: Spacing; label: string }[] = [
  { value: "compact", label: "Compact" },
  { value: "comfortable", label: "Comfortable" },
  { value: "spacious", label: "Spacious" },
];

const MARGINS: { value: Margin; label: string }[] = [
  { value: "narrow", label: "Narrow" },
  { value: "normal", label: "Normal" },
  { value: "wide", label: "Wide" },
];

export function CustomizationPanel() {
  const c = useCVStore((s) => s.data.customization);
  const setCustomization = useCVStore((s) => s.setCustomization);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-zinc-900 text-white">
          <Paintbrush className="h-4 w-4" />
        </span>
        <div>
          <h3 className="text-sm font-semibold text-zinc-900">Customization</h3>
          <p className="text-xs text-zinc-500">
            Fine-tune typography, color, and layout.
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Font family</Label>
        <Select
          value={c.fontFamily}
          onChange={(e) =>
            setCustomization({ fontFamily: e.target.value as FontFamily })
          }
        >
          {FONTS.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label}
            </option>
          ))}
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Primary color</Label>
        <div className="flex flex-wrap items-center gap-2">
          {COLOR_PRESETS.map((color) => (
            <button
              key={color}
              type="button"
              aria-label={`Use color ${color}`}
              onClick={() => setCustomization({ primaryColor: color })}
              className={cn(
                "h-7 w-7 rounded-full ring-2 ring-offset-2 ring-offset-white transition",
                c.primaryColor.toLowerCase() === color.toLowerCase()
                  ? "ring-zinc-900"
                  : "ring-transparent hover:ring-zinc-300"
              )}
              style={{ backgroundColor: color }}
            />
          ))}
          <input
            type="color"
            value={c.primaryColor}
            onChange={(e) => setCustomization({ primaryColor: e.target.value })}
            className="h-7 w-7 cursor-pointer rounded-full border border-zinc-200 bg-white p-0"
            aria-label="Pick custom color"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Text size</Label>
          <Select
            value={c.textSize}
            onChange={(e) =>
              setCustomization({ textSize: e.target.value as TextSize })
            }
          >
            {TEXT_SIZES.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Section spacing</Label>
          <Select
            value={c.spacing}
            onChange={(e) =>
              setCustomization({ spacing: e.target.value as Spacing })
            }
          >
            {SPACINGS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Page margin</Label>
          <Select
            value={c.margin}
            onChange={(e) =>
              setCustomization({ margin: e.target.value as Margin })
            }
          >
            {MARGINS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Display</Label>
          <div className="space-y-1.5 rounded-md border border-zinc-200 bg-white p-2 text-sm">
            <label className="flex items-center justify-between gap-2 text-zinc-800">
              <span>Show photo</span>
              <input
                type="checkbox"
                checked={c.showPhoto}
                onChange={(e) =>
                  setCustomization({ showPhoto: e.target.checked })
                }
                className="h-4 w-4 rounded border-zinc-300"
              />
            </label>
            <label className="flex items-center justify-between gap-2 text-zinc-800">
              <span>Section icons</span>
              <input
                type="checkbox"
                checked={c.showIcons}
                onChange={(e) =>
                  setCustomization({ showIcons: e.target.checked })
                }
                className="h-4 w-4 rounded border-zinc-300"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
