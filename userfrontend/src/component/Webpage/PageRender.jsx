// PageRenderer.jsx
import { useParams } from "react-router-dom";
import AboutUs from "./AboutUs";
import ContactUs from "./ContactUs";

export default function PageRenderer() {
  const { slug } = useParams();

  if (slug === "gioi-thieu") return <AboutUs />;
  if (slug === "lien-he") return <ContactUs />;

  return <p>Không tìm thấy trang phù hợp.</p>;
}
