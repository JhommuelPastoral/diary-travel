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

type OAuthProvider = "google" | "github" | "apple";
export default function LoginPage() {
  const supabase = createClient();
  const handleGoogleSignIn = async (provider: OAuthProvider) => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      
    } catch (error) {
      console.log("Sign in error", error);      
    }
    finally {
      console.log("Sign in complete");
    }
  };
  return (
    <div className="flex min-h-dvh items-center justify-center">
      <Card className="w-md shadow-none ring-0 gap-4">
        <CardHeader className="flex items-center flex-col">
          <Image src="/l.png" alt="Luma Logo" width={50} height={50} loading="eager" />
          <CardTitle className="text-2xl tracking-tighter">Welcome to Luma.</CardTitle>
          <CardDescription className="text-sm text-muted-foreground text-center">Sign in to access your personal journal and continue tracking your memories.</CardDescription>
        </CardHeader>
        <CardContent className="gap-2 flex flex-col">
          <Button className="w-full cursor-pointer flex items-center justify-center gap-2 p-2 rounded-[5px]" variant={"outline"} onClick={() => handleGoogleSignIn("google")}>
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