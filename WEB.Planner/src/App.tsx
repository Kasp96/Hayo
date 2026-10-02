import { AppLayout } from "./layouts/AppLayout/AppLayout";
import { Toaster } from "react-hot-toast";
function App() {
  return (
    <>
      <AppLayout />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 2000,
        }}
      />
    </>
  );
}

export default App;
