import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import RightGutter from "./components/RightGutter";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <div className="flex min-h-screen background-color-primary p-5">
      <Sidebar />

      <MainContent />

      <RightGutter />
    </div>
  );
}
