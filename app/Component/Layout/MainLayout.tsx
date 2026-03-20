import LeftPanel from "./LeftPanel";
import RightPanel from "./RightPanel";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-primaryBg flex justify-center pt-20">
      <div className="w-full max-w-6xl h-[85vh] flex border rounded-2xl overflow-hidden shadow-2xl">
        {/* LEFT */}
        <div className="w-1/2 flex items-center justify-center border-r border-white">
          <LeftPanel />
        </div>

        {/* RIGHT */}
        <div className="w-1/2 h-full overflow-y-scroll scrollbar-hide">
          <RightPanel />
        </div>
      </div>
    </div>
  );
}
