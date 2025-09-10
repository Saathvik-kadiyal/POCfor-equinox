import React from "react";
import { useSelector } from "react-redux";

const Contact = () => {
  const auth = useSelector((state) => state.auth);
  console.log(auth);
  return (
    <>
      <div>
        <h1>{auth.user.username}</h1>
        <span>
          {" "}
          <a href={`mailto:${auth.user.email}`}>
            {auth.user.username}'s mailId
          </a>
        </span>
      </div>
    </>
  );
};

export default Contact;
