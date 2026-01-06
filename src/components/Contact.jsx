import profile from "../assets/Lucky.jpg";

function Contact() {
  return (
    <div>
      <h1>Contact Me</h1>

      <img
        src={profile}
        alt="My Photo"
        width="150"
        style={{ borderRadius: "50%" }}
      />

      <p>Name: Pallavi</p>
      <p>Email: pallavi@gmail.com</p>
      <p>Phone: 9876543210</p>
      <p>Age: 17</p>
      <p>Gender: Female</p>
      <p>Study: Btech</p>
    </div>
  );
}

export default Contact;