import { useDocumentTitle } from "../lib/useDocumentTitle";


const AboutUs = () => {
  useDocumentTitle("About");
  return (
    <div className="mx-auto max-w-3xl">
      <div className="prose prose-zinc max-w-none dark:prose-invert prose-h1:text-3xl prose-h1:tracking-tight prose-h2:text-xl">
        <h1>About InkWell</h1>
        
        <section>
          <h2>Our Team</h2>
          <p>
            We are a dynamic team of two developers, <strong>Rahul</strong> and <strong>Sumukh</strong>, who have collaborated to build this project. With a passion for creating innovative solutions and a commitment to delivering high-quality software, we combined our skills and expertise to bring <strong>Ink Well</strong> to life.
          </p>
        </section>

        <section>
          <h2>Our Approach</h2>
          <p>
            For <strong>Ink Well</strong>, we utilized the <strong>MERN</strong> stack—MongoDB, Express.js, React.js, and Node.js—to create a robust and scalable application. Our choice of technology ensures that the application is both efficient and responsive, providing a seamless user experience.
          </p>
          <p>
            In addition, we incorporated <strong>Tailwind CSS</strong> for styling. Tailwind&apos;s utility-first approach allowed us to design a modern and visually appealing interface with ease. It helped us maintain consistency across the application and ensured that the design is both functional and aesthetically pleasing.
          </p>
          <p>
            To enhance the user interface further, we integrated <strong>Accertinity UI</strong>. This UI library provided us with a range of components and design patterns that helped us create a polished and user-friendly experience.
          </p>
        </section>

        <section>
          <h2>Our Vision</h2>
          <p>
            Our goal was to build an application that is not only powerful and efficient but also easy to use. We believe that by leveraging modern technologies and focusing on user-centric design, we have created something that meets these objectives and delivers value to our users.
          </p>
        </section>
      </div>
    </div>
  );
};

export default AboutUs;
