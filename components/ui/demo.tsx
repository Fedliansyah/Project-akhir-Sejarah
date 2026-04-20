"use client";
import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import Image from "next/image";

export function HeroScrollDemo() {
  return (
    <div className="flex flex-col overflow-hidden bg-surface-container-low pb-[500px] pt-[500px]">
      <ContainerScroll
        titleComponent={
          <>
            <div className="inline-flex items-center gap-2 bg-secondary-container/50 text-on-secondary-container px-4 py-2 rounded-full border border-secondary/20 shadow-sm mb-6">
              <span className="text-xs font-bold tracking-[0.2em] uppercase">Momen Bersejarah</span>
            </div>
            <h1 className="text-4xl font-semibold text-primary font-headline">
              Ketangguhan & Cinta <br />
              <span className="text-4xl md:text-[6rem] font-bold mt-4 leading-none text-secondary italic">
                di Tanah Rencong
              </span>
            </h1>
            <p className="text-xl text-on-surface-variant mt-6 max-w-3xl mx-auto italic">
              Scroll untuk melihat kisah heroik Teuku Umar dan Cut Nyak Dien yang menggetarkan Aceh
            </p>
          </>
        }
      >
        <Image
          src={`https://images.unsplash.com/photo-1579274455169-2a714e9e00fa?w=1400&h=720&fit=crop`}
          alt="Perjuangan Aceh"
          height={720}
          width={1400}
          className="mx-auto rounded-2xl object-cover h-full object-left-top"
          draggable={false}
        />
      </ContainerScroll>
    </div>
  );
}
