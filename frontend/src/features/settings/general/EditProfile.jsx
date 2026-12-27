import UserProfile from "../../../ui/atoms/UserProfile";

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

function EditProfile({ backgroundColor, profilePic, isPending, mutate }) {
  function handleChangePictture(value) {
    mutate({
      profile_pic: value,
    });
  }

  return (
    <div
      style={{
        "--profile-bg": backgroundColor,
      }}
      className={baseClasses.div}
    >
      <UserProfile
        disabled={isPending}
        onChange={handleChangePictture}
        token="xl"
        profilePic={profilePic}
      />
    </div>
  );
}

export default EditProfile;
