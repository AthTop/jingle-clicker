import Layout from "@/components/Layout.tsx";
import Footer from "@/components/Footer.tsx";
import Game from "@/components/Game.tsx";

function App() {
  return (
    <>
      <Layout>
        <Game />
        <Footer />
      </Layout>
    </>
  );
}

export default App;
