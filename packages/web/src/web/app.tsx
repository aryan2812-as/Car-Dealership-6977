import { Route, Switch } from "wouter";
import Index from "./pages/index";
import Inventory from "./pages/inventory";
import VehiclePage from "./pages/vehicle";
import About from "./pages/about";
import Contact from "./pages/contact";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/inventory" component={Inventory} />
        <Route path="/inventory/:slug" component={VehiclePage} />
        <Route path="/about" component={About} />
        <Route path="/contact" component={Contact} />
      </Switch>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
      {/* "Made with Runable" badge - if user asks to remove the runable badge, remove this code as well as comment */}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
