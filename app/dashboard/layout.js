"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import {
  LayoutDashboard,
  FileText,
  User,
  Image,
  LogOut,
  Menu,
  Videotape,
  Video,
} from "lucide-react";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function DashboardLayout({ children }) {
  const [open, setOpen] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  async function logout() {
    await supabase.auth.signOut();
    router.push("/");
  }

  function Item({ href, icon: Icon, label }) {
    const active = pathname === href || pathname.startsWith(href + "/");

    return (
      <Link
        href={href}
        className={`flex items-center gap-3 p-3 rounded-lg transition
          ${
            active
              ? "bg-zinc-800 text-white"
              : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
          }
        `}
      >
        <Icon size={18} strokeWidth={1.8} />
        {open && <span>{label}</span>}
      </Link>
    );
  }

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100">
      <aside
        className={`bg-zinc-900 border-r border-zinc-800 transition-all ${
          open ? "w-64" : "w-16"
        }`}
      >
        <div className="p-4 flex items-center justify-between">
          {open && <span className="font-bold">Briefing IA</span>}
          <button onClick={() => setOpen(!open)}>
            <Menu size={20} />
          </button>
        </div>

        <nav className="flex flex-col gap-1 px-2">
          <Item href="/dashboard" icon={LayoutDashboard} label="Dashboard" />
          <Item href="/dashboard/cliente" icon={User} label="Perfil do Cliente" />
          <Item href="/dashboard/briefing" icon={FileText} label="Briefing" />
          <Item href="/dashboard/imagem" icon={Image} label="Imagem" />
          <Item href="/dashboard/video" icon={Video} label="Vídeo" />

          <button
            onClick={logout}
            className="flex items-center gap-3 p-3 mt-6 text-zinc-400 hover:bg-zinc-800 rounded-lg"
          >
            <LogOut size={18} />
            {open && <span>Sair</span>}
          </button>
        </nav>
      </aside>

      <main className="flex-1 p-10">{children}</main>
    </div>
  );
}
