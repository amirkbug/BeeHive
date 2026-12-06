import UserProfile from "../../../ui/atoms/UserProfile";

import { useSelector } from "react-redux";

const baseClasses = {
  div: `
  relative
  flex flex-col
  items-start
  w-full
  gap-2.5
  px-4 py-4
  rounded-lg
  bg-linear-to-b
  

  from-(--profile-bg) to-primary-100
  dark:to-secondary-500
  `,

  iconDoutone: `
  absolute
  bottom-2
  left-17
  cursor-pointer
  `,
};

function EditProfile() {
  const { userBackgroundColor } = useSelector((state) => state.settings);

  return (
    <div
      style={{
        "--profile-bg": userBackgroundColor,
      }}
      className={baseClasses.div}
    >
      <UserProfile token="xl" />
    </div>
  );
}

export default EditProfile;
