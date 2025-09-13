/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";

const TeamCard = ({
  teamThumb,
  socialIcon,
  socialIcon2,
  socialIcon3,
  teamSubTitle,
  teamTitle,
}) => {
  return (
    <div className="team-box group relative p-[30px] rounded-2xl bg-white bg-opacity-25 border-2 border-white transition-all duration-500 hover:border-PrimaryColor-0">
      <div className="team-thumb relative overflow-hidden rounded-xl after:absolute after:bottom-0 after:left-0 after:bg-gradient-to-t after:from-PrimaryColor-0 after:from-20% after:via-PrimaryColor-0 after:via-10% after:to-transparent after:w-full after:h-0 after:transition-all after:duration-500 group-hover:after:h-1/3">
        <img src={teamThumb} className="w-full xl:w-[inherit] m-auto" />
      </div>
    </div>
  );
};

export default TeamCard;
