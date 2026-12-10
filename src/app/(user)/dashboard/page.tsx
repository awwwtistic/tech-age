import Container from "@/components/Container";
import SignOut from "@/components/SignOut";
import Title from "@/components/Title";
import { getSession, validateSession } from "@/lib/manageSession";
import Image from "next/image";
import { MdSwitchAccount } from "react-icons/md";

const DashboardPage = async () => {
  await validateSession();
  const session = await getSession();

  return (
    <Container className="py-10 lg:py-14">
      <Title>Welcome to your Dashboard</Title>
      <div className="mt-6 flex max-w-xl items-center gap-4 rounded-card border border-lineSoft bg-surface p-6">
        {session?.user?.image ? (
          <Image
            src={session.user.image}
            alt="userImage"
            width={200}
            height={200}
            className="w-10 h-10 rounded-full"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-canvas border border-lineSoft flex items-center justify-center">
            <MdSwitchAccount className="text-2xl text-ink" />
          </div>
        )}
        <div>
          <p className="text-base font-medium text-ink">{session?.user?.name}</p>
          <p className="text-sm text-inkMuted">{session?.user?.email}</p>
        </div>
      </div>
      <div className="mt-5">
        <SignOut />
      </div>
    </Container>
  );
};

export default DashboardPage;
