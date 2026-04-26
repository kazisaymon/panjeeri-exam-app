import { Provider, useSelector } from "react-redux";
import { useEffect } from "react";
import { store } from "../store";
import "../styles/globals.css";
import { themes } from "../themes";

function ThemeApplier({ children }) {
  const theme = useSelector((s) => s.settings.theme);
  const lang = useSelector((s) => s.settings.language);

  useEffect(() => {
    const vars = themes[theme] || themes.light;
    const root = document.documentElement;
    Object.entries(vars).forEach(([key, val]) => {
      root.style.setProperty(key, val);
    });
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang === "bn" ? "bn" : "en";
  }, [lang]);

  return children;
}

export default function App({ Component, pageProps }) {
  return (
    <Provider store={store}>
      <ThemeApplier>
        <Component {...pageProps} />
      </ThemeApplier>
    </Provider>
  );
}
