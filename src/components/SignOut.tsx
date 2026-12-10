import { signOut } from "@/auth";

const SignOut = () => {
  return (
    <form
      action={async () => {
        "use server";
        await signOut();
      }}
    >
      <button
        type="submit"
        className="border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink rounded-btn hover:border-ink hoverEffect"
      >
        Sign Out
      </button>
    </form>
  );
};

export default SignOut;
