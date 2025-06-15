
import { create } from "zustand";
import { CameraView } from "../components/MultiViewRenderer";

interface MultiViewStore {
  activeView: CameraView;
  setActiveView: (view: CameraView) => void;
}

const useStore = create<MultiViewStore>((set) => ({
  activeView: "isometric",
  setActiveView: (view) => set({ activeView: view }),
}));

export default useStore;
