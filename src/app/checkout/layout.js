import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function mainpage({ children }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen flex flex-col">
        <div className="flex-grow">
          {children}
        </div>
      </main>
      <Footer />
    </>
  )
}