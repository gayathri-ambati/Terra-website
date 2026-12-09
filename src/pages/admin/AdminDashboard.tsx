import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BASE_URL from "@/ApiUrls/api";
import logoImg from "@/assets/logo.avif"; 
// Added Icons
import { LayoutDashboard, LogOut, Eye, Trash2 } from "lucide-react"; 

export interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  organization: string | null;
  enquiry_type: string | null;
  message: string;
  source: "web_form" | "voice_assistant" | string;
  created_at: string;
}

interface ContactsResponse {
  success: boolean;
  data: Contact[];
  total: number;
}

export default function AdminDashboard() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>("");
  const [source, setSource] = useState<string>("");
  const [selected, setSelected] = useState<Contact | null>(null);
  const navigate = useNavigate();

  // Filter data locally for instant search
  const filteredContacts = contacts.filter((c) => {
    const searchLower = search.toLowerCase();
    const matchesSearch = 
      c.name.toLowerCase().includes(searchLower) ||
      c.email.toLowerCase().includes(searchLower) ||
      c.message.toLowerCase().includes(searchLower);
    const matchesSource = source ? c.source === source : true;
    
    return matchesSearch && matchesSource;
  });

  const load = async (): Promise<void> => {
    setLoading(true);
    try {
      // Fetch all data initially, we will filter it on the client side
      const res = await fetch(`${BASE_URL}/api/admin/contacts`);
      const data: ContactsResponse = await res.json();
      setContacts(data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (localStorage.getItem("admin_auth") !== "1") {
      navigate("/admin/login", { replace: true });
      return;
    }
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogout = (): void => {
    localStorage.removeItem("admin_auth");
    navigate("/admin/login", { replace: true });
  };

  const handleDelete = async (id: number): Promise<void> => {
    if (!window.confirm("Delete this enquiry?")) return;
    await fetch(`${BASE_URL}/api/admin/contacts/${id}`, { method: "DELETE" });
    setContacts((c) => c.filter((x) => x.id !== id));
    if (selected?.id === id) setSelected(null);
  };

  const newContactsCount = contacts.filter(c => {
    const date = new Date(c.created_at);
    const today = new Date();
    return date.toDateString() === today.toDateString();
  }).length;

  const servicesRequested = new Set(contacts.map(c => c.enquiry_type).filter(Boolean)).size;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white px-6 py-3 shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={logoImg} alt="Logo" className="h-14 w-auto object-contain" />
            <h1 className="hidden text-xl font-bold text-slate-800 sm:block">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 text-sm font-medium text-slate-600 md:flex">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                A
              </span>
              Admin
            </div>
            
            {/* Added Window Icon before Logout */}
            <button
              onClick={() => navigate("/")} // Navigates to main website
              className="flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-200"
            >
              <LayoutDashboard size={16} />
              <span className="hidden sm:inline">Main Site</span>
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-100"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl p-6">
        <h2 className="mb-6 text-2xl font-bold text-slate-800">Dashboard Overview</h2>

        {/* Stats Cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Total contacts" value={contacts.length} icon="📁" />
          <StatCard title="New" value={contacts.length} icon="✨" />
          <StatCard title="Received today" value={newContactsCount} icon="📅" />
          <StatCard title="Services requested" value={servicesRequested || 0} icon="💼" />
        </div>

        {/* Welcome Banner */}
        <div className="mb-8 flex flex-col items-start justify-between rounded-2xl bg-white p-6 shadow-sm md:flex-row md:items-center">
          <div>
            <h3 className="text-lg font-bold text-slate-800">Welcome back, Admin 👋</h3>
            <p className="mt-1 text-sm text-slate-500">
              Check new requests and follow up with your contacts from the Contacts page.
            </p>
          </div>
        </div>

        {/* Filters (No Search Button Needed) */}
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, message..."
            className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
          <select
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          >
            <option value="">All Sources</option>
            <option value="web_form">Web Form</option>
            <option value="voice_assistant">Voice Assistant</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl bg-white shadow-sm border border-slate-200">
          {loading ? (
            <p className="p-8 text-center text-slate-500">Loading...</p>
          ) : filteredContacts.length === 0 ? (
            <p className="p-8 text-center text-slate-500">No enquiries found.</p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Source</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredContacts.map((c) => (
                  <tr key={c.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-800">{c.name}</td>
                    <td className="px-6 py-4 text-slate-600">{c.email}</td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-700">
                        {c.source}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      {new Date(c.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-3">
                        <button 
                          onClick={() => setSelected(c)} 
                          className="rounded-lg p-2 text-emerald-600 transition-colors hover:bg-emerald-50"
                          title="View Details"
                        >
                          <Eye size={18} />
                        </button>
                        <button 
                          onClick={() => void handleDelete(c.id)} 
                          className="rounded-lg p-2 text-red-500 transition-colors hover:bg-red-50"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-800">Enquiry #{selected.id}</h2>
              <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600">
                ✕
              </button>
            </div>
            <dl className="space-y-3 text-sm">
              <Row label="Name" value={selected.name} />
              <Row label="Email" value={selected.email} />
              <Row label="Phone" value={selected.phone || "—"} />
              <Row label="Organization" value={selected.organization || "—"} />
              <Row label="Type" value={selected.enquiry_type || "—"} />
              <Row label="Source" value={selected.source} />
              <Row label="Date" value={new Date(selected.created_at).toLocaleString()} />
            </dl>
            <div className="mt-5">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">Message</p>
              <p className="whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
                {selected.message}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Helper Components
function StatCard({ title, value, icon }: { title: string; value: number; icon: string }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm border border-slate-100">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 text-xl">
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="text-2xl font-bold text-slate-800">{value}</p>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-slate-50 py-2">
      <dt className="font-medium text-slate-500">{label}</dt>
      <dd className="text-right font-medium text-slate-800">{value}</dd>
    </div>
  );
}