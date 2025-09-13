/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";

const TeamCard = ({
  teamThumb,
  title,
  teamSubTitle,
  teamTitle,
}) => {
  return (
    <div className="team-box group relative p-[30px] rounded-2xl bg-white bg-opacity-25 border-2 border-white transition-all duration-500">
      <div className="team-thumb relative overflow-hidden rounded-xl ">
        <img src={teamThumb} className="w-full xl:w-[inherit] m-auto" />
      </div>
      <div className="relative transition-all duration-500rounded-md text-center pt-8">
        <h4 className="font-AlbertSans font-semibold text-[25px] lg:text-2xl xl:text-[25px] text-HeadingColor-0 transition-all duration-500">
          {title}
        </h4>
        <h6 className="font-AlbertSans font-semibold text-[13px] lg:text-2xl xl:text-[13px]  text-gray-700 transition-all duration-500">
          {teamTitle}
        </h6>
        <h6 className="font-AlbertSans text-gray-500 text-sm transition-all duration-500 mb-2 h-[40px] overflow-hidden hover:h-full ">
          {teamSubTitle}
        </h6>
      </div>
    </div>
  );
};

export default TeamCard;
