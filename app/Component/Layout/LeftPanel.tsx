import ProfileCard from "../Sections/ProfileCard";
import { FaGlobe, FaTwitter, FaInstagram } from "react-icons/fa";

export default function LeftPanel() {
  return (
      <div className="flex items-center justify-center">
        <ProfileCard
          name="Aaabad Ahmed"
          description="A Software Engineer who has developed countless innovative solutions."
          image="/profile/dummy.jpg"
          socials={[
            { icon: <FaGlobe />, link: "#" },
            { icon: <FaTwitter />, link: "#" },
            { icon: <FaInstagram />, link: "#" },
          ]}
      />
      </div>
      
  );
}
