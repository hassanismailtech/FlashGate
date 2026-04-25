"use client";

import * as React from "react";
import { parseEther } from "viem";
import { useSendTransaction, useWaitForTransactionReceipt } from "wagmi";

type TicketState = "IDLE" | "PAYING" | "VALID";

const EVENT = {
  title: "Cafe Cursor Lagos: VIP Access",
  description: "April 26 - Exclusive Proof of Ship Entry.",
  priceCelo: "0.05",
} as const;

function ActiveTicket({
  hash,
  title,
}: {
  hash: `0x${string}`;
  title: string;
}) {
  const [now, setNow] = React.useState(() => new Date());

  React.useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 250);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-fuchsia-500/35 bg-black p-5 shadow-[0_0_120px_-40px_rgba(217,70,239,1)]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -inset-20 opacity-95 bg-[radial-gradient(circle_at_20%_10%,rgba(217,70,239,0.55),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(34,211,238,0.35),transparent_55%),radial-gradient(circle_at_50%_95%,rgba(16,185,129,0.28),transparent_55%)]" />

        <div className="absolute inset-0 opacity-70 animate-[pulse_0.9s_ease-in-out_infinite] bg-[radial-gradient(circle_at_50%_50%,rgba(217,70,239,0.40),transparent_52%)]" />
        <div className="absolute inset-0 opacity-60 animate-[pulse_1.15s_ease-in-out_infinite] bg-[radial-gradient(circle_at_50%_50%,rgba(34,211,238,0.25),transparent_55%)]" />

        <div className="absolute inset-0 opacity-[0.22] bg-[linear-gradient(to_bottom,transparent_0%,rgba(255,255,255,0.10)_50%,transparent_100%)] animate-[scan_1.2s_linear_infinite]" />
        <style>{`@keyframes scan{0%{transform:translateY(-30%)}100%{transform:translateY(30%)}}`}</style>
      </div>

      <div className="relative flex flex-col items-center gap-5">
        <div className="w-full">
          <div className="flex items-center justify-between">
            <div className="text-[11px] font-semibold tracking-[0.35em] text-fuchsia-200/90">
              FLASHGATE • VALID
            </div>
            <div className="flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1">
              <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_30px_rgba(52,211,153,1)] animate-[pulse_0.55s_ease-in-out_infinite]" />
              <div className="text-[11px] font-semibold text-emerald-200 tracking-wide">
                LIVE
              </div>
            </div>
          </div>

          <div className="mt-3 text-sm font-medium text-zinc-100/90">
            {title}
          </div>
        </div>

        <div className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-6">
          <div className="text-center font-mono text-[52px] leading-none font-semibold tracking-tight text-zinc-50 tabular-nums drop-shadow-[0_0_18px_rgba(34,211,238,0.35)]">
            {now.toLocaleTimeString(undefined, { hour12: false })}
          </div>
          <div className="mt-3 text-center text-xs font-medium tracking-[0.28em] text-zinc-300/80">
            DO NOT SCREENSHOT
          </div>
        </div>

        <div className="w-full rounded-2xl border border-white/10 bg-black/40 p-4">
          <div className="text-[11px] font-medium tracking-[0.22em] text-zinc-400">
            TX HASH
          </div>
          <div className="mt-2 break-all font-mono text-[12px] leading-5 text-cyan-200/90">
            {hash}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const { data: hash, isPending, sendTransaction, error } = useSendTransaction();

  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({
      hash,
      confirmations: 1,
      query: { enabled: Boolean(hash) },
    });

  const state: TicketState =
    isConfirmed && hash ? "VALID" : isPending || isConfirming ? "PAYING" : "IDLE";

  const onBuy = React.useCallback(() => {
    sendTransaction({
      to: "0x000000000000000000000000000000000000dEaD",
      value: parseEther(EVENT.priceCelo),
    });
  }, [sendTransaction]);

  return (
    <div className="min-h-full flex flex-col bg-black text-zinc-100">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(217,70,239,0.20),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(34,211,238,0.14),transparent_55%),radial-gradient(circle_at_50%_90%,rgba(16,185,129,0.10),transparent_55%)]" />

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-5 py-10">
        <header className="flex flex-col gap-3">
          <div className="text-xs font-medium tracking-[0.35em] text-zinc-400">
            CELO • MINIPAY • MICRO-TICKET
          </div>
          <h1 className="text-4xl font-semibold tracking-tight">
            FlashGate<span className="text-fuchsia-300">.</span>
          </h1>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="text-[11px] font-semibold tracking-[0.35em] text-zinc-400">
              EVENT
            </div>
            <div className="mt-2 text-xl font-semibold text-zinc-50">
              {EVENT.title}
            </div>
            <div className="mt-1 text-sm text-zinc-300/90">
              {EVENT.description}
            </div>
            <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-4 py-3">
              <div className="text-sm text-zinc-200">Price</div>
              <div className="text-sm font-semibold text-cyan-200">
                {EVENT.priceCelo} CELO
              </div>
            </div>
          </div>
        </header>

        {state === "VALID" && hash ? (
          <ActiveTicket hash={hash} title={EVENT.title} />
        ) : (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="flex items-start justify-between gap-6">
              <div>
                <div className="text-sm text-zinc-300/90">Ticket</div>
                <div className="mt-2 text-2xl font-semibold">
                  {EVENT.priceCelo} CELO
                </div>
                <div className="mt-1 text-sm text-zinc-400">
                  Sends native CELO to a dummy address.
                </div>
              </div>

              <div className="flex flex-col items-end gap-2">
                <div className="rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3 py-1 text-xs text-fuchsia-200">
                  {state}
                </div>
              </div>
            </div>

            <button
              onClick={onBuy}
              disabled={isPending || isConfirming}
              className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-5 py-3 text-base font-semibold text-black shadow-[0_0_60px_-25px_rgba(217,70,239,0.9)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending || isConfirming ? "Processing…" : "Buy Ticket"}
            </button>

            <div className="mt-4 space-y-2">
              {hash ? (
                <div className="rounded-xl border border-white/10 bg-black/40 p-3">
                  <div className="text-xs text-zinc-400">Tx hash</div>
                  <div className="mt-1 break-all font-mono text-xs text-cyan-200/90">
                    {hash}
                  </div>
                </div>
              ) : null}

              {error ? (
                <div className="text-sm text-red-300">
                  {error.message}
                </div>
              ) : null}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
