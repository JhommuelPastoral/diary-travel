"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";

import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const supabase = createClient();
  const handleGoogleSignIn = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/api/auth/callback`,
      },
    });

    if (error) {
      console.log(error.message);
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center">
      <Card className="w-md shadow-none ring-0 gap-4">
        <CardHeader className="flex items-center flex-col">
          <Image src="/logo.svg" alt="Luma Logo" width={50} height={50} className="hover:rotate-20 transition-transform duration-200" />
          <CardTitle className="text-2xl tracking-tighter">Welcome to Luma.</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">Sign in to continue to your personal diary.</CardDescription>
        </CardHeader>
        <CardContent className="gap-2 flex flex-col">
          <Button className="w-full cursor-pointer flex items-center justify-center gap-2 p-2 rounded-[5px]" variant={"outline"} onClick={handleGoogleSignIn}>
            <Image src="https://thesvg.org/icons/google/default.svg" alt="Google Logo" width={20} height={20}/>
            <span>Sign in with Google</span>
          </Button>
          <Button className="w-full cursor-pointer flex items-center justify-center gap-2 p-2 rounded-[5px]" variant={"outline"}>
            <Image src="https://thesvg.org/icons/github/default.svg" alt="Google Logo" width={20} height={20} />
            <span>Sign in with Github</span>
          </Button>
        </CardContent>
        <CardFooter className="flex items-center justify-center">
          <p className="text-sm text-muted-foreground">Capture your memories, one moment at a time.</p>
        </CardFooter>
      </Card>
    </div>
  );
}