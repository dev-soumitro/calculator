import Calculator from "./components/Calculator";
import ThemeSwitchr from "./components/ThemeSwitcher";
const App = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-(--light-100) dark:bg-(--dark-100) max-sm:bg-(--bg-dark) max-sm:dark:bg-(--bg)">
      <div className="w-full overflow-hidden border-(--light-200) bg-(--bg-dark) py-4 text-(--text-dark) dark:border-(--dark-300) dark:bg-(--bg) dark:text-(--text) sm:min-h-160 sm:w-[340px] sm:rounded-[45px] sm:border-8 sm:shadow-2xl">
        <div className="px-4 mb-4">
          <ThemeSwitchr />
        </div>
        <Calculator />
      </div>
    </div>
  );
};

export default App;
