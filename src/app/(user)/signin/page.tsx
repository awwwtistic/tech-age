import { signIn } from "@/auth";
import Container from "@/components/Container";
import { SignInForm } from "@/components/SignInForm";
import googleImage from "@/assets/googleImage.png";
import githubImage from "@/assets/githubImage.png";
import Image from "next/image";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/manageSession";

const SignInPage = async () => {
  const session = await getSession();

  if (session?.user) {
    redirect("/");
  }

  const googleEnabled = Boolean(
    process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET
  );
  const githubEnabled = Boolean(
    process.env.AUTH_GITHUB_ID && process.env.AUTH_GITHUB_SECRET
  );
  const demoEnabled = process.env.DEMO_LOGIN === "true";
  const demoEmails = (process.env.DEMO_EMAILS || "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

  return (
    <Container className="py-16 lg:py-24 flex flex-col items-center justify-center">
      <div className="w-full max-w-[500px] rounded-card border border-lineSoft bg-surface p-8 sm:p-10">
        <Image
          src="/techage-logo.svg"
          alt="TechAge logo"
          width={104}
          height={104}
          className="mx-auto h-[104px] w-[104px]"
        />
        <h1 className="mt-5 text-center text-[28px] font-medium leading-tight text-ink">
          Sign in to TechAge
        </h1>
        {(googleEnabled || githubEnabled) && (
          <div className="mb-6 mt-6">
            <h2 className="text-sm font-medium text-inkMuted">OAuth sign in</h2>
            <div className="flex flex-wrap items-center gap-3 mt-3">
              {googleEnabled && (
                <form
                  action={async () => {
                    "use server";
                    await signIn("google", { redirectTo: "/" });
                  }}
                  className="flex items-center gap-2 border border-line bg-surface px-4 py-2.5 rounded-btn text-sm font-medium text-ink hover:border-ink hoverEffect"
                >
                  <Image src={googleImage} alt="googleImage" className="w-8" />
                  <button type="submit">Signin with Google</button>
                </form>
              )}
              {githubEnabled && (
                <form
                  action={async () => {
                    "use server";
                    await signIn("github", { redirectTo: "/" });
                  }}
                  className="flex items-center gap-2 border border-line bg-surface px-4 py-2.5 rounded-btn text-sm font-medium text-ink hover:border-ink hoverEffect"
                >
                  <Image src={githubImage} alt="githubImage" className="w-8" />
                  <button type="submit">Signin with Github</button>
                </form>
              )}
            </div>
          </div>
        )}
        <SignInForm
          demoEnabled={demoEnabled}
          demoEmails={demoEmails}
          oauthEnabled={googleEnabled || githubEnabled}
        />
      </div>
    </Container>
  );
};

export default SignInPage;
