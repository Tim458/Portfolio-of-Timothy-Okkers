import "./App.css";
import ObserverProvider from "./ObserverProvider.tsx";
import Card from "./Card.jsx";
import file_0000000054e8820d86cbd5e9fdac425f.png from "src/assets/images"

function App() {
  return (
    <>
      <ObserverProvider>
        <div className="min-h-screen bg-gray-800 flex flex-col items-center justify-center px-5 py-10 gap-5 text-center">
          <h2 className="text-red-50 text-4xl sm:text-5xl font-light motion-preset-shrink motion-opacity-in-100 motion-translate-y-in-1000 motion-blur-in-md motion-duration-2100">
            Timothy Okkers
          </h2>
          <p className="typewriter text-red-50  sm:text-md font-thin">
            Front-End Developer
          </p>
        </div>

        <div className="bg-gray-800 py-8 px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl italic text-red-50 font-light text-center sm:text-left intersect-once intersect:motion-preset-blur-right motion-duration-1500">
            Personal projects
          </h2>

          <div className="mt-8 flex flex-wrap justify-center gap-6 sm:gap-8 lg:gap-10">
            <a
              href="/Projects/NextRead/index.html"
              className="w-full max-w-xs sm:w-auto"
            >
              <Card
                title="NextRead"
                description="An app that suggests books to read using the Google Books API."
              />
            </a>
            <div className="w-full max-w-xs sm:w-auto">
              <a href="/Projects/Interactive%20Dashboard/index.html">
              <Card
                title="Dashboard"
                description="An interactive dashboard using HTML, CSS, and JavaScript to track habits and visualize progress."
              />
              </a>
            </div>
            <a
              href="/Projects/Task%20Manager/dist/src/app.jsx"
              className="w-full max-w-xs sm:w-auto"
            >
              <Card
                title="Task Manager"
                description="A task manager application built with React and TailwindCSS."
              />
            </a>
          </div>
        </div>

        <div className="bg-gray-800 py-8 px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl italic text-red-50 font-light text-center sm:text-left intersect-once intersect:motion-preset-blur-right motion-duration-1500">
            A little bit about me
          </h2>

          <div className="mt-8 flex flex-col items-center gap-8 lg:flex-row lg:items-center lg:justify-center lg:gap-12">
            <p className="max-w-3xl text-base sm:text-xl lg:text-1xl text-red-50 font-light intersect-once intersect:motion-preset-blur-right motion-duration-2000">
              A passionate, self-taught front-end developer with a strong focus
              on creating great user experiences through web applications and
              websites using modern JavaScript as well as frameworks and tools.
              Always willing to learn new technologies and best practices. I am
              a team player who enjoys collaborating with others to create
              innovative solutions and continuously improve my skills.
            </p>

            <img
              className="w-full max-w-sm rounded-sm object-cover shadow-lg intersect-once intersect:motion-preset-blur-left motion-duration-2000"
              alt="portfolio-picture"
              src='file_0000000054e8820d86cbd5e9fdac425f.png'
            />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-gray-50 intersect:motion-preset-blur-up-lg motion-duration-2500">
            <a
              href="mailto:timothyleookkers1@gmail.com"
              aria-label="Email Timothy"
            >
              <svg
                className="text-2xl hover:scale-110 cursor-pointer"
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="0"
                viewBox="0 0 1024 1024"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M928 160H96c-17.7 0-32 14.3-32 32v640c0 17.7 14.3 32 32 32h832c17.7 0 32-14.3 32-32V192c0-17.7-14.3-32-32-32zm-40 110.8V792H136V270.8l-27.6-21.5 39.3-50.5 42.8 33.3h643.1l42.8-33.3 39.3 50.5-27.7 21.5zM833.6 232L512 482 190.4 232l-42.8-33.3-39.3 50.5 27.6 21.5 341.6 265.6a55.99 55.99 0 0 0 68.7 0L888 270.8l27.6-21.5-39.3-50.5-42.7 33.2z"></path>
              </svg>
            </a>

            <svg
              className="text-2xl hover:scale-110 cursor-pointer"
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="0"
              viewBox="0 0 1024 1024"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M847.7 112H176.3c-35.5 0-64.3 28.8-64.3 64.3v671.4c0 35.5 28.8 64.3 64.3 64.3h671.4c35.5 0 64.3-28.8 64.3-64.3V176.3c0-35.5-28.8-64.3-64.3-64.3zm0 736c-447.8-.1-671.7-.2-671.7-.3.1-447.8.2-671.7.3-671.7 447.8.1 671.7.2 671.7.3-.1 447.8-.2 671.7-.3 671.7zM230.6 411.9h118.7v381.8H230.6zm59.4-52.2c37.9 0 68.8-30.8 68.8-68.8a68.8 68.8 0 1 0-137.6 0c-.1 38 30.7 68.8 68.8 68.8zm252.3 245.1c0-49.8 9.5-98 71.2-98 60.8 0 61.7 56.9 61.7 101.2v185.7h118.6V584.3c0-102.8-22.2-181.9-142.3-181.9-57.7 0-96.4 31.7-112.3 61.7h-1.6v-52.2H423.7v381.8h118.6V604.8z"></path>
            </svg>

            <p className="text-center text-sm sm:text-base intersect-once font-light break-all">
              timothyleookkers1@gmail.com
            </p>
          </div>
        </div>
      </ObserverProvider>
    </>
  );
}

export default App;
