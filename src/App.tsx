import { observer } from "mobx-react-lite";
import { store } from "./store";
import { Scene } from "./components/Scene";
import { Layout, Plus, Minus, Info } from "lucide-react";

const App = observer(() => {
  return (
    <div className="flex h-screen w-screen overflow-hidden font-sans text-neutral-900">
      {/* Sidebar Controls */}
      <aside className="w-80 border-r border-neutral-200 bg-white p-8 flex flex-col gap-8 shadow-sm z-10">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight mb-1">
            Cabinet Configurator
          </h1>
          <p className="text-sm text-neutral-500 italic">
            3D Shelf Tower System
          </p>
        </div>

        <div className="space-y-6">
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
              <Layout size={14} />
              <span>Layout</span>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium flex justify-between">
                  Number of Cabinets
                  <span className="text-neutral-400 font-mono">
                    {store.cabinetCount}
                  </span>
                </label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      store.setCabinetCount(store.cabinetCount - 1)
                    }
                    className="flex-1 flex items-center justify-center p-2 rounded-lg bg-neutral-100 hover:bg-neutral-200 transition-colors"
                    disabled={store.cabinetCount <= 1}
                  >
                    <Minus size={16} />
                  </button>
                  <button
                    onClick={() =>
                      store.setCabinetCount(store.cabinetCount + 1)
                    }
                    className="flex-1 flex items-center justify-center p-2 rounded-lg bg-neutral-100 hover:bg-neutral-200 transition-colors"
                    disabled={store.cabinetCount >= 100}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <div className="pt-4 space-y-3 border-t border-neutral-100">
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-500">Width</span>
                  <span className="font-medium">{store.cabinetWidthInches}"</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-500">Height</span>
                  <span className="font-medium">{store.cabinetHeightInches}"</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-500">Depth</span>
                  <span className="font-medium">{store.cabinetDepthInches}"</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-500">Board Thickness</span>
                  <span className="font-medium">{store.boardThicknessInches}"</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="mt-auto pt-8 border-top border-neutral-100">
          <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100">
            <p className="text-xs leading-relaxed text-neutral-600">
              Each shelf position is calculated dynamically and can be used to
              place items accurately in the 3D space.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Viewport */}
      <main className="flex-1 relative">
        <Scene />

        {/* Overlay Info */}
        <div className="absolute bottom-8 right-8 pointer-events-none">
          <div className="bg-white/80 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-xl flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-400 mb-1">
              System
            </span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="text-sm font-medium">
                {store.cabinetCount} Units Active
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
});

export default App;
