import Image from "next/image";
import { redirect } from "next/navigation";
import Login from "@/components/admin/Login";
import { signedIn } from "@/lib/auth";

export default async function LoginPage() {
  if (await signedIn()) redirect("/admin");
  return <main id="main" className="grid min-h-dvh place-items-center bg-mist p-5"><div className="w-full max-w-[440px] bg-white p-7 md:p-10">
    <Image src="/images/ed-oval-dark.png" alt="Ed Edirisooriya" width={64} height={88} className="mb-8 h-[88px] w-auto" />
    <h1 className="t-h3 mb-6">Sign in to your dashboard</h1>
    <Login />
    <p className="t-sm mt-6 text-slate">Forgot your password? Ask your website developer to set a new one.</p>
  </div></main>;
}
