import React from "react";

const Contact = () => {
  return <div>
    <h1 className="text-2xl font-bold text-center m-4">Contact Us</h1>
    <form div className="flex flex-col w-6/12 m-auto mt-4">
      <input type="text" placeholder="Your Name" className="border border-gray-300 p-2 rounded mb-4" />
      <input type="message" placeholder="Your Message" className="border border-gray-300 p-2 rounded mb-4" />
      <button type="submit" className="bg-blue-500 text-white p-2 rounded">Send</button>
    </form>
    </div>;
};

export default Contact;
