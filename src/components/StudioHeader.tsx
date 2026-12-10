import Link from "next/link";
import { IoReturnDownBack } from "react-icons/io5";
import Logo from "./Logo";
// @ts-expect-error: Component props are not strictly typed
const StudioHeader = (props) => {
  return (
    <div>
      <div className="flex items-center justify-between bg-ink p-5 text-white">
        <Link
          href={"/"}
          className="flex items-center gap-3 font-medium hover:text-white duration-200 text-white/80"
        >
          <IoReturnDownBack className="text-2xl" /> Go to Website
        </Link>

        <Logo className="text-white" />
        <p className="hidden md:inline-flex text-sm">
          Admin Studio for TechAge
        </p>
      </div>
      {props.renderDefault(props)}
    </div>
  );
};

export default StudioHeader;
