import HorizintalJustNone from "../../assets/userProfilePlaceholder/HorizintalJustNone.jpg";

//Object for diffrent variations
const tokens = {
  sm: "w-10 h-10",
  md: "w-12 h-12",
  lg: "w-14 h-14",
  xl: "w-19.25 h-19.25",
};

//Base classes
const baseClasses = {
  img: `
  object-cover
  items-center
  rounded-full
  transition-all
  hover:shadow-300-BoxShadowM active:scale-95
  cursor-pointer
  `,
};

//Component itself
function UserProfile({ token = "md", disabled = false, profilePic, onChange }) {
  function handleImageChange(e) {
    const file = e.target.files?.[0];

    if (file) {
      onChange?.(file);
    }
  }

  return (
    <label>
      <img
        className={`
          ${baseClasses.img}
          ${tokens[token]}
        `}
        src={profilePic || HorizintalJustNone}
        alt="User profile"
      />

      {onChange && (
        <input
          disabled={disabled}
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="
            hidden
          "
        />
      )}
    </label>
  );
}
export default UserProfile;
