"use client";
import Image from "next/image";
import { type ReactNode, useState, useEffect, useRef } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, X } from "lucide-react";
import { media } from "@/data/media";
import { hours, statusAt } from "@/data/shop";
export function Photo({
  id,
  priority = false,
  className = "",
}: {
  id: string;
  priority?: boolean;
  className?: string;
}) {
  const m = media[id];
  const [failed, fail] = useState("");
  return (
    <span className={"photo " + className} style={{ aspectRatio: m?.aspect }}>
      {m?.available && failed !== id ? (
        <Image
          src={m.src}
          alt={m.alt}
          width={m.width}
          height={m.height}
          sizes={
            priority
              ? "(max-width: 767px) 100vw, (max-width: 1200px) 60vw, 56vw"
              : "(max-width: 767px) 50vw, 33vw"
          }
          style={{ objectPosition: m.objectPosition }}
          className={m.source}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : "auto"}
          onError={() => fail(id)}
        />
      ) : (
        <span className="plate">
          <Crest />
          {process.env.NODE_ENV === "development" && (
            <small>
              {m?.src} · {m?.aspect}
            </small>
          )}
        </span>
      )}
    </span>
  );
}
export function Crest() {
  return (
    <svg
      width="48"
      height="56"
      viewBox="0 0 52 58"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      aria-hidden="true"
    >
      <path d="M26 2C22 15 7 20 7 35a19 19 0 0 0 38 0C45 20 30 15 26 2Z" />
      <path d="M26 12C21 21 13 24 13 35a13 13 0 0 0 26 0C39 24 31 21 26 12ZM7 43C2 37 1 29 3 21l6 5m36 17c5-6 6-14 4-22l-6 5M10 19l7-7m25 7-7-7" />
      <path d="M32 31a7.8 7.8 0 1 0 0 10v-5h-6m6 0h3" strokeWidth="2" />
      <path d="m26 19 2 3-2 3-2-3z" fill="currentColor" />
    </svg>
  );
}
export function External({
  href,
  children,
  className = "textlink",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      {className === "textlink" && <ArrowUpRight size={18} />}
    </a>
  );
}
export function Status() {
  const [text, set] = useState("Daily · " + hours);
  useEffect(() => {
    const sync = () => set(statusAt(new Date()));
    sync();
    const timer = setInterval(sync, 30000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="status" aria-live="polite">
      {text} IST
    </span>
  );
}
export function Modal({
  title,
  close,
  children,
  kind = "",
}: {
  title: string;
  close: () => void;
  children: ReactNode;
  kind?: string;
}) {
  const previous = useRef<Element | null>(null);
  return (
    <Dialog.Root
      open
      onOpenChange={(v) => {
        if (!v) close();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="overlay" />
        <Dialog.Content
          aria-describedby={undefined}
          data-lenis-prevent
          className={"modal " + kind}
          onOpenAutoFocus={() => {
            previous.current = document.activeElement;
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            if (previous.current instanceof HTMLElement)
              previous.current.focus({ preventScroll: true });
          }}
        >
          <div className="modalTitle">
            <Dialog.Title>{title}</Dialog.Title>
            <Dialog.Close className="icon cross" aria-label="Close">
              <X />
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
