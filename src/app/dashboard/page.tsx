"use client";

import {Button } from "@/components/ui/button";
import {createClient } from "@/lib/supabase/client";
import {useRouter} from "next/navigation";
import {useEffect, useState} from "react";
import type {Session, UserResponse} from "@supabase/supabase-js";

export default function Dashboard() {
  const supabase = createClient();
  const router = useRouter();
  const [session, setSession] = useState<Session|null>(null);
  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.log(error.message);
    }
    router.push("/login");
  }

  useEffect(() => {
    const getSession = async () => {
      const {data, error } = await supabase.auth.getSession();
      const {data:{user}} = await supabase.auth.getUser();
      if(data?.session){
        setSession(data?.session);
      }
    }
    getSession();
  }, [supabase]);
  console.log(session);
  return (
    <div>
      <Button onClick={handleSignOut}>Log Out</Button>
    </div>
  );
}