"use client";

import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import {
  LayoutGrid,
  Book,
  CirclePlus,
  Star,
  CircleUser,
} from "lucide-react";

export default function Dashboard() {
  const supabase = createClient();
  const router = useRouter();

  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    const getSession = async () => {
      const { data } = await supabase.auth.getSession();

      if (data.session) {
        setSession(data.session);
      }
    };

    getSession();
  }, [supabase]);


  const navItems = [
    LayoutGrid,
    Book,
    CirclePlus,
    Star,
    CircleUser,
  ];


  return (
    <div className="relative h-dvh w-full">

      {/* Dock */}
      <div
        className="
          absolute bottom-0 left-0 right-0
          h-15
          border-t
          border-black/25
          flex items-center justify-around
          gap-2
          px-2
          bg-background
        "
      >
        {navItems.map((Icon, index) => (
          <Button
            key={index}
            variant="ghost"
            size="icon"
            className={`
              rounded-full
              flex-1
              [&_svg]:size-5!
              ${index === 2 
                ? "[&_svg]:size-8!"
                : ""
              }
            `}
          >
            <Icon />
          </Button>
        ))}

      </div>

    </div>
  );
}