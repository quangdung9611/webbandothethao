import React, { useEffect, useState } from "react";
import DOMPurify from "dompurify";
import "../CSS/contact.css";

const mapLinks = {
"VNB Quận 10": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.598184679293!2d106.6706785!3d10.7789944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f2803991cd3%3A0xea6a05e2ce7c8e9b!2sVNB%20Sports%20-%20H%E1%BB%87%20th%E1%BB%91ng%20c%E1%BB%ADa%20h%C3%A0ng%20c%E1%BA%A7u%20l%C3%B4ng%2C%20tennis%2C%20pickleball!5e0!3m2!1sen!2s!4v1699270000000!5m2!1sen!2s",
  "VNB Quận 12": "https://www.google.com/maps/embed?pb=!3m1!4b1!1m3!2m1!1svnb%20qu%E1%BA%ADn%2012!5e0!3m2!1sen!2s!4v1699270000000!5m2!1sen!2s",
  "VNB Phú Nhuận": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.056719598979!2d106.6726119!3d10.8084564!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317529dc0e812ae9%3A0xce84c71ca087efbc!2sVNB%20Sports%20-%20H%E1%BB%87%20th%E1%BB%91ng%20c%E1%BB%ADa%20h%C3%A0ng%20c%E1%BA%A7u%20l%C3%B4ng%2C%20tennis%2C%20pickleball!5e0!3m2!1sen!2s!4v1699270000000!5m2!1sen!2s",
    "VNB Quận 7": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.314316733469!2d106.7041407!3d10.737795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f0b25223f2f%3A0x58b32de8d8e248fc!2sVNB%20Sports%20-%20H%E1%BB%87%20th%E1%BB%91ng%20c%E1%BB%ADa%20h%C3%A0ng%20c%E1%BA%A7u%20l%C3%B4ng%2C%20tennis%2C%20pickleball!5e0!3m2!1sen!2s!4v1699270000000!5m2!1sen!2s",

"VNB Quận 9": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3917.998645222781!2d106.7720263!3d10.8466303!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752701f57a6d57%3A0x45606003b0f1f76e!2sGi%C3%A0y%20c%E1%BA%A7u%20l%C3%B4ng%20qu%E1%BA%ADn%209%20-%20VNB%20SPORTS!5e0!3m2!1sen!2s!4v1699270000000!5m2!1sen!2s",

 "VNB Quận 2": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.520492891697!2d106.7430853!3d10.7923262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3175279dbb0cf495%3A0x23279ac2ddb95086!2sVNB%20Sports%20-%20H%E1%BB%87%20th%E1%BB%91ng%20c%E1%BB%ADa%20h%C3%A0ng%20c%E1%BA%A7u%20l%C3%B4ng%2C%20tennis%2C%20pickleball!5e0!3m2!1sen!2s!4v1699270000000!5m2!1sen!2s",

  "VNB Quận 6": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.509276267803!2d106.6261483!3d10.749396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752d6e4a060935%3A0xc8ea37da5cde5e44!2sVNB%20Sports%20-%20H%E1%BB%87%20th%E1%BB%91ng%20c%E1%BB%ADa%20h%C3%A0ng%20c%E1%BA%A7u%20l%C3%B4ng%2C%20tennis%2C%20pickleball!5e0!3m2!1sen!2s!4v1699270000000!5m2!1sen!2s",

  "VNB Quận 8": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.413504328598!2d106.6595234!3d10.7345075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3175297e768a85fb%3A0x31f402422aab9f3a!2sVNB%20Sports%20-%20H%E1%BB%87%20th%E1%BB%91ng%20c%E1%BB%ADa%20h%C3%A0ng%20c%E1%BA%A7u%20l%C3%B4ng%2C%20tennis%2C%20pickleball!5e0!3m2!1sen!2s!4v1699270000000!5m2!1sen!2s",

 "VNB PREMIUM Quận 1": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.777787387838!2d106.68869767480594!3d10.75069225966259!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f72d0bc4ea9%3A0xfa39f13320f23152!2sVNB%20Premium%20Qu%E1%BA%ADn%201!5e0!3m2!1sen!2s!4v1699270000000!5m2!1sen!2s",
"VNB Super Center": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3917.364172264416!2d106.6756319!3d10.8689462!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752990a1304a91%3A0x3322ec95d523dddc!2sVNB%20Sports%20Super%20Center!5e0!3m2!1sen!2s!4v1699270000000!5m2!1sen!2s",

};

const ContactUs = () => {
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [selectedBranch, setSelectedBranch] = useState("VNB Quận 10");

  useEffect(() => {
    fetch("http://localhost:5000/api/pages/lien-he")
      .then((res) => {
        if (!res.ok) throw new Error("Lỗi khi fetch dữ liệu");
        return res.json();
      })
      .then((data) => setContact(data))
      .catch((err) => {
        console.error(err);
        setError("Không thể tải dữ liệu");
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Gửi phản hồi:", formData);
  };

  if (loading) return <p>Đang tải nội dung...</p>;
  if (error) return <p>{error}</p>;
  if (!contact) return <p>Không tìm thấy trang liên hệ.</p>;

  return (
    <div className="about-container">
      <h2 className="about-title">{contact.title}</h2>

      <div className="contact-wrapper">
        {/* Form liên hệ */}
        <div className="contact-form">
          <p className="hotline">📞 Hotline: 0775533338 / 02866800400</p>
          <p className="email">📧 Email: hotro@dungsport.com</p>

          <form onSubmit={handleSubmit}>
            <label>Họ và tên *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            <label>Email *</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />

            <label>Điện thoại *</label>
            <input
              type="text"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />

            <label>Nội dung *</label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
            />

            <button type="submit">Gửi thông tin</button>
          </form>
        </div>

        {/* Danh sách địa chỉ và bản đồ */}
        <div className="contact-content">
          {/* Danh sách chi nhánh có thể click */}
<ul className="branch-list">
  {Object.keys(mapLinks).map((branch) => (
    <li
      key={branch}
      className={branch === selectedBranch ? "active" : ""}
      onClick={() => setSelectedBranch(branch)}
    >
      {branch}
    </li>
  ))}
</ul>

          {/* <ul className="branch-list">
            {Object.keys(mapLinks).map((branch) => (
              <li
                key={branch}
                className={branch === selectedBranch ? "active" : ""}
                onClick={() => setSelectedBranch(branch)}
              >
                {branch}
              </li>
            ))}
          </ul> */}

         
        </div>
      </div>
       <div className="map-embed">
            <iframe
              title={selectedBranch}
              src={mapLinks[selectedBranch]}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
    </div>
  );
};

export default ContactUs;
