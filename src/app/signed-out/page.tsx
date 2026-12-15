import Link from "next/link";

export default function SignedOutPage() {
  return (
    <main className="min-h-screen bg-[#F7F3ED] px-5 py-20">
      <section className="mx-auto max-w-lg rounded-2xl border border-[#DDD7CB] bg-white p-8 text-center">
        <h1 className="text-3xl font-extrabold text-[#263B30]">You've signed out.</h1>
        <p className="mt-4 text-[#625E57]">Your app session has ended. You can sign in to access your cookbooks.</p>
        <Link href="/api/auth/login" className="mt-7 inline-flex rounded-full bg-[#C62820] px-8 py-4 font-bold text-white">Log in</Link>
      </section>
    </main>
  );
}
