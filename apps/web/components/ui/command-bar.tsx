"use client";

import * as React from "react";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { commandEntities } from "../../lib/data";

export function CommandBar() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <button
        className="glass rounded-xl px-4 py-2 text-sm text-white/80"
        onClick={() => setOpen(true)}
      >
        Smart Command <span className="ml-3 rounded border border-white/20 px-1.5 py-0.5 text-xs">Ctrl+K</span>
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-24" onClick={() => setOpen(false)}>
          <div className="glass w-full max-w-2xl rounded-2xl p-3" onClick={(e) => e.stopPropagation()}>
            <Command label="Global Search" shouldFilter>
              <Command.Input placeholder="Jump to student, faculty, or report..." className="w-full rounded-lg border border-white/10 bg-transparent p-3 text-sm text-white outline-none" />
              <Command.List className="mt-2 max-h-80 overflow-auto">
                <Command.Empty className="p-3 text-sm text-white/60">No matching entity.</Command.Empty>
                {commandEntities.map((entity) => (
                  <Command.Item
                    key={entity.id}
                    value={`${entity.label} ${entity.type}`}
                    className="command-item cursor-pointer rounded-lg p-3 text-sm"
                    onSelect={() => {
                      setOpen(false);
                      router.push(entity.href);
                    }}
                  >
                    <span className="text-white">{entity.label}</span>
                    <span className="ml-2 text-xs text-[#C5A059]">{entity.type}</span>
                  </Command.Item>
                ))}
              </Command.List>
            </Command>
          </div>
        </div>
      ) : null}
    </>
  );
}
