import React, { useRef } from "react";
import "./cardStyles.css";
import ButtonBox from "../atoms/ButtonBox.jsx";

const Card = ({ id, title, price, thumbnail, onClick, btnText, btnColor,disable }) => {
  const cardRef = useRef(null);
  const imgRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    const image = imgRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -1.5;
    const rotateY = ((x - centerX) / centerX) * 1.5;

    const translateX = ((x - centerX) / centerX) * 0.8;
    const translateY = ((y - centerY) / centerY) * 0.8;

    card.style.transform = `
  perspective(600px)
  rotateX(${rotateX}deg)
  rotateY(${rotateY}deg)
  translateX(${translateX}px)
  translateY(${translateY}px)
`;

    image.style.transform = `
  perspective(900px)
  rotateX(${rotateX}deg)
  rotateY(${rotateY}deg)
  translateX(${translateX}px)
  translateY(${translateY}px)
`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    const image = imgRef.current;
    card.style.transform =
      "perspective(600px) rotateX(0deg) rotateY(0deg) translateX(0px) translateY(0px)";
    image.style.transform =
      "perspective(600px) rotateX(0deg) rotateY(0deg) translateX(0px) translateY(0px)";
  };

  return (
    <div
      className="card"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      key={id}
    >
      <div className="imgDiv" ref={imgRef}>
        <img
          src={thumbnail}
          alt="Sample"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderRadius: "8px",
          }}
        />
      </div>
      <div className="content">
        <h3 className="h3">{title}</h3>
        <div className="ctaArea">
          <p>$ {price}</p>
          <ButtonBox color={btnColor} onClick={onClick} disable={disable}>
            {btnText}
          </ButtonBox>
        </div>
      </div>
    </div>
  );
};

export default Card;
