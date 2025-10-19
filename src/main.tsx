import { render } from "preact";
import { App } from "./App";
import "./styles/index.scss";
import { initializePWA } from "./features/shared/utils/serviceWorker";
import "./features/i18n/index";

render(<App />, document.getElementById("app") as HTMLElement);

initializePWA()
  .then(() => {})
  .catch((_error) => {});
