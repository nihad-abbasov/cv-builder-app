"use client";

import * as React from "react";

import { AuraTemplate } from "@/components/templates/AuraTemplate";
import { ClassicTemplate } from "@/components/templates/ClassicTemplate";
import { ExecutiveTemplate } from "@/components/templates/ExecutiveTemplate";
import { MinimalTemplate } from "@/components/templates/MinimalTemplate";
import { ModernTemplate } from "@/components/templates/ModernTemplate";
import { StudioTemplate } from "@/components/templates/StudioTemplate";
import type { TemplateType } from "@/types/cv";
import { useCVStore } from "@/store/cv-store";

export const CV_PREVIEW_ID = "cv-preview-document";
// 210mm × 297mm at 96 DPI
const PAGE_W = 794;
const PAGE_H = 1123;

export const CVPreview = React.forwardRef<HTMLDivElement, unknown>(
  function CVPreview(_props, ref) {
    const data = useCVStore((s) => s.data);
    const containerRef = React.useRef<HTMLDivElement | null>(null);
    const innerRef = React.useRef<HTMLDivElement | null>(null);
    const [scale, setScale] = React.useState(1);
    const [innerHeight, setInnerHeight] = React.useState(PAGE_H);

    React.useImperativeHandle(ref, () => innerRef.current as HTMLDivElement);

    React.useEffect(() => {
      const container = containerRef.current;
      if (!container) return;
      const update = () => {
        const width = container.clientWidth;
        const next = Math.min(1, width / PAGE_W);
        setScale(Math.max(0.3, next));
      };
      update();
      const observer = new ResizeObserver(update);
      observer.observe(container);
      return () => observer.disconnect();
    }, []);

    React.useEffect(() => {
      const inner = innerRef.current;
      if (!inner) return;
      const update = () => {
        setInnerHeight(Math.max(PAGE_H, inner.offsetHeight));
      };
      update();
      const ro = new ResizeObserver(update);
      ro.observe(inner);
      return () => ro.disconnect();
    }, [data]);

    const Template = templateFor(data.template);

    return (
      <div ref={containerRef} className="w-full">
        <div
          className="mx-auto"
          style={{ width: PAGE_W * scale, height: innerHeight * scale }}
        >
          <div
            style={{
              width: PAGE_W,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
          >
            <div ref={innerRef} id={CV_PREVIEW_ID}>
              <Template data={data} />
            </div>
          </div>
        </div>
      </div>
    );
  }
);

function templateFor(template: TemplateType) {
  switch (template) {
    case "modern":
      return ModernTemplate;
    case "minimal":
      return MinimalTemplate;
    case "executive":
      return ExecutiveTemplate;
    case "studio":
      return StudioTemplate;
    case "aura":
      return AuraTemplate;
    case "classic":
    default:
      return ClassicTemplate;
  }
}
