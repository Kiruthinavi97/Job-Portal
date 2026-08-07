import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import TextAnimation from "../../TextAnimation";

const Card = ({ iconBg, src, title, paragraph, titleColor, delay, link, buttonText }) => (
  <motion.div
    whileHover={{ scale: 1.02 }}
    className="relative shrink-0 flex flex-col border border-[#D9D9D9] md:min-h-[460px] items-center justify-start shadow-xl hover:shadow-2xl transition-shadow duration-200 w-full md:w-[375px] rounded-[20px]"
  >
    <div
      className={`relative flex items-center justify-center overflow-hidden ${iconBg} w-full h-[196px] rounded-t-[20px]`}
    >
      <img
        alt={`title ${title}`}
        src={src}
        className="relative -translate-y-4 h-[170px] w-auto max-w-[80%] object-contain"
      />
    </div>
    <div className="px-7 py-9 md:py-0 md:pt-8 md:pb-12 flex flex-col items-start flex-1 justify-between w-full">
      <div>
        <TextAnimation delay={delay / 4}>
          <h3
            className={`font-grotesk text-2xl mb-2 md:mb-[18px] font-bold md:text-[1.75rem] leading-[34.72px] ${titleColor}`}
          >
            {title}
          </h3>
        </TextAnimation>
        <TextAnimation delay={delay}>
          <p className="text-[1.125rem] leading-8 text-default font-normal !font-inter">
            {paragraph}
          </p>
        </TextAnimation>
      </div>
      <Link
        to={link}
        className={`mb-2 mt-6 inline-flex items-center justify-center px-6 py-3 rounded-full font-grotesk font-semibold border-2 ${titleColor} border-current hover:bg-current hover:text-white transition-colors duration-200`}
      >
        {buttonText}
      </Link>
    </div>
  </motion.div>
);

Card.propTypes = {
  iconBg: PropTypes.string,
  src: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  paragraph: PropTypes.string.isRequired,
  titleColor: PropTypes.string,
  delay: PropTypes.number,
  link: PropTypes.string.isRequired,
  buttonText: PropTypes.string.isRequired,
};

export default Card;