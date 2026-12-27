import { MdArrowOutward } from "react-icons/md";

interface Props {
  image: string;
  alt: string;
  link?: string;
}

const WorkImage = ({ image, alt, link }: Props) => (
  <div className="work-image">
    <a
      className="work-image-in"
      href={link}
      target="_blank"
      rel="noreferrer"
      aria-label={link && `${alt} on GitHub`}
      data-cursor="disable"
    >
      {link && (
        <div className="work-link">
          <MdArrowOutward />
        </div>
      )}
      <img src={image} alt={alt} loading="lazy" />
    </a>
  </div>
);

export default WorkImage;
