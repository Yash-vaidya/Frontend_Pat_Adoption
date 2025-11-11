import React from "react";
import "./Blogs.css";

// ✅ Importing images
import buddy from "../assets/imgs/dogg.png";
import kitty from "../assets/imgs/kitty.png";
import bull from "../assets/imgs/Bulldog.png";
import retriever from "../assets/imgs/GoldenRetriever.png";

const Blogs = () => {
  const blogs = [
    {
      id: 1,
      name: "Buddy - The Golden Retriever",
      age: "2 Years",
      img: retriever,
      text: "Buddy is a cheerful and affectionate Golden Retriever who loves outdoor adventures and belly rubs. He enjoys fetching balls and is always excited to meet new friends. His gentle temperament makes him perfect for families with kids. With regular walks and love, Buddy will fill your home with joy and warmth.",
    },
    {
      id: 2,
      name: "Kitty - The Persian Cat",
      age: "1.5 Years",
      img: kitty,
      text: "Kitty is a graceful Persian cat who loves calm spaces and cozy naps by the window. Her soft fur and calm eyes make her a true beauty. She enjoys being pampered and brushed regularly. Kitty bonds deeply with her humans and loves curling up beside them on quiet evenings.",
    },
    {
      id: 3,
      name: "Rocky - The Bulldog",
      age: "3 Years",
      img: bull,
      text: "Rocky might look tough, but he’s a big softie at heart! This Bulldog is loyal, protective, and gentle with kids. He enjoys short walks, tasty treats, and long naps. His wrinkly face and loving eyes will melt your heart every single day. Rocky makes an ideal companion for city life.",
    },
    {
      id: 4,
      name: "Max - The Labrador Puppy",
      age: "8 Months",
      img: buddy,
      text: "Max is an energetic Labrador puppy full of curiosity and love. He adores playing with toys, learning new tricks, and running around the park. Labs are known for their intelligence and loyalty, and Max is no different — he’s always ready to make your day brighter with his playful energy!",
    },
  ];

  return (
    <div className="blogs-container container">
      <h1 className="blogs-title">Our Lovely Animal Stories</h1>

      {blogs.map((blog, index) => (
        <div
          key={blog.id}
          className={`blog-item row align-items-center ${
            index % 2 === 0 ? "left" : "right"
          }`}
        >
          <div className="col-md-5 d-flex justify-content-center">
            <img src={blog.img} alt={blog.name} className="blog-img" />
          </div>
          <div className="col-md-7 blog-content">
            <h2>{blog.name}</h2>
            <p className="blog-age">Age: {blog.age}</p>
            <p className="blog-text">{blog.text}</p>
            <button className="adopt-btn">Adopt</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Blogs;
