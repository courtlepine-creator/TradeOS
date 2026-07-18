type SidebarItemProps = {
  label: string;
  active?: boolean;
};

function SidebarItem({ label, active = false }: SidebarItemProps) {
  return (
    <button
      className={`w-full rounded-lg px-4 py-3 text-left transition ${
        active
          ? "bg-blue-600 text-white"
          : "text-slate-300 hover:bg-slate-800"
      }`}
    >
      {label}
    </button>
  );
}

export default function Sidebar() {
  return (
    <aside className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-3xl font-bold text-white">
          TradeOS
        </h1>

        <p className="text-slate-400 mt-2">
          Decision Engine
        </p>
      </div>

      <nav className="flex-1 p-4 space-y-2">

        <SidebarItem
          label="Dashboard"
          active
        />

        <SidebarItem label="Morning Scan" />

        <SidebarItem label="Trade Engine" />

        <SidebarItem label="Journal" />

        <SidebarItem label="Statistics" />

        <SidebarItem label="Settings" />

      </nav>

      <div className="border-t border-slate-800 p-5">
        <p className="text-green-400 font-medium">
          ● Ready
        </p>

        <p className="text-sm text-slate-500 mt-1">
          Awaiting market scan
        </p>
      </div>
    </aside>
  );
}