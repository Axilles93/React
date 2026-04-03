import "./App.css";
import Header from "./components/main/Header";

import { AuthProvider } from "./hooks/AuthContext";

import AppRouter from "./routes/AppRouter";

function App() {
  return (
    <div className="App">
      <AuthProvider>
        <Header />
        <AppRouter />
        {/* <RoutesMy /> */}
      </AuthProvider>
    </div>
  );
}

export default App;
