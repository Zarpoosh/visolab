"use client";

import { Fragment, useState } from "react";
import Image from "next/image";
import {
  Building2,
  BrainCircuit,
  Code,
  Globe,
  GraduationCap,
  HeartPulse,
  MapPin,
  ScanEye,
} from "lucide-react";

import CopyItem from "@/components/common/CopyItem";
import { siteConfig } from "@/config/site";
import { contactEntries } from "@/lib/contacts";
import type { Dict } from "@/lib/i18n";
import CardFace from "./CardFace";

const areaIcons = {
  GraduationCap,
  HeartPulse,
  Building2,
  BrainCircuit,
  ScanEye,
  Code,
} as const;

export default function BusinessCard({ t }: { t: Dict["card"] }) {
  const [flipped, setFlipped] = useState(false);

  const toggle = () => setFlipped((f) => !f);

  const rows = [
    ...contactEntries.map(({ key, Icon, text, value }) => ({
      key,
      icon: <Icon size={14} />,
      text,
      value,
      ltr: true,
    })),
    {
      key: "location",
      icon: <MapPin size={14} />,
      text: t.location,
      value: t.location,
      ltr: false,
    },
    {
      key: "web",
      icon: <Globe size={14} />,
      text: new URL(siteConfig.url).host,
      value: siteConfig.url,
      ltr: true,
    },
  ];

  return (
    <div className="animate-float [perspective:1400px]">
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={t.hint}
        onClick={toggle}
        onKeyDown={(e) => {
          if (
            e.target === e.currentTarget &&
            (e.key === "Enter" || e.key === " ")
          ) {
            e.preventDefault();
            toggle();
          }
        }}
        className={`preserve-3d relative h-[270px] w-[min(92vw,420px)] cursor-pointer transition-transform duration-[1200ms] ease-in-out ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* Front */}
        <CardFace inert={flipped}>
          <div className="flex w-full flex-col items-center text-center">
            <div className="relative h-20 w-full">
              <Image
                src="/images/img3.png"
                alt="VisoLab"
                fill
                priority
                sizes="(min-width: 460px) 380px, 85vw"
                className="object-contain"
              />
            </div>

            <p className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-xs font-semibold tracking-widest text-cyan-300">
              {t.taglines.map((w, i) => (
                <Fragment key={w}>
                  {i > 0 && <span aria-hidden>•</span>}
                  <span>{w}</span>
                </Fragment>
              ))}
            </p>

            <div className="mt-3 flex w-full flex-col items-center space-y-0.5 text-center">
              {rows.map((r) => (
                <div key={r.key} className="w-full flex justify-center">
                  <CopyItem
                    icon={r.icon}
                    text={r.text}
                    value={r.value}
                    ltr={r.ltr}
                    copiedLabel={t.copied}
                  />
                </div>
              ))}
            </div>
          </div>
        </CardFace>

        {/* Back */}
        <CardFace back inert={!flipped}>
          <div className="flex w-full flex-col items-center text-center">
            <h2 className="text-sm font-bold text-cyan-300">{t.backTitle}</h2>

            <div className="mt-3 flex w-full items-center justify-between gap-3">
              <ul className="grid min-w-0 flex-1 grid-cols-3 gap-2">
                {t.areas.map((a) => {
                  const Icon = areaIcons[a.icon as keyof typeof areaIcons];

                  if (!Icon) return null;

                  return (
                    <li
                      key={a.name}
                      className="flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl bg-white/5 p-2 text-center text-[11px] leading-tight text-slate-200"
                    >
                      <Icon
                        size={22}
                        className="shrink-0 text-cyan-300"
                        aria-hidden
                      />
                      <span className="break-words leading-5">{a.name}</span>
                    </li>
                  );
                })}
              </ul>

              <figure className="shrink-0 flex flex-col items-center text-center">
                <Image
                  src="/images/qr.png"
                  alt={t.scan}
                  width={88}
                  height={88}
                  className="rounded-lg bg-white p-1"
                />

                <figcaption className="mt-2 text-center text-[10px] text-slate-300">
                  {t.scan}
                </figcaption>
              </figure>
            </div>
          </div>
        </CardFace>
      </div>
    </div>
  );
}
