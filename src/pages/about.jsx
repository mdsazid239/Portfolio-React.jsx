export default function About() {
  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row items-center justify-center p-8">
      <div className="md:w-1/2 md:pr-12 text-center md:text-left">
        <h2 className="text-4xl font-bold mb-4 text-gray-800">About Me</h2>
        <p className="text-gray-700 mb-4">
          I am a passionate frontend developer specializing in React.js. I design and build modern, responsive, and user-friendly web applications.
        </p>
        <p className="text-gray-700">
          Skilled in HTML, CSS, JavaScript, React, Tailwind CSS, Redux, and UI/UX design. I continuously improve to create clean and professional web experiences.
        </p>
      </div>
      <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
        <img
          src="https://via.placeholder.com/300"
          alt="About Me"
          className="rounded-full shadow-2xl w-64 h-64 object-cover"
        />
      </div>
    </div>
  );
}