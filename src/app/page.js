"use client";

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";

const supabase = createClient();
const allMedia = []; // start empty (user will add real content later)

export default function HomePage() {
  const [tab, setTab] = useState("home");
  const [search, setSearch] = useState("");
  const [watched, setWatched] = useState([]);

  async function handleUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    console.log("Uploading file:", file.name);

    const filePath = `videos/${Date.now()}-${file.name}`;

    const { data, error } = await supabase.storage
      .from("videos")
      .upload(filePath, file, {
        upsert: true,
      });

    if (error) {
      console.error("UPLOAD ERROR:", error);
      alert("Upload failed: " + error.message);
      return;
    }

    const { data: publicData } = supabase.storage
      .from("videos")
      .getPublicUrl(filePath);

    console.log("UPLOAD SUCCESS URL:", publicData.publicUrl);
    alert("Upload OK: " + file.name);

    // allow re-upload of same file
    e.target.value = "";
  }

  const filteredMedia = allMedia.filter((item) => {
    const matchSearch = item.title.toLowerCase().includes(search.toLowerCase());
    return matchSearch;
  });

  const continueWatching = allMedia.filter((item) =>
    watched.includes(item.id)
  );

  function handleWatch(item) {
    if (!watched.includes(item.id)) {
      setWatched((prev) => [...prev, item.id]);
    }
  }

  function clearWatchHistory() {
    setWatched([]);
  }

  return (
    <main className="min-h-screen bg-black text-white p-6">

      {/* TITLE */}
      <h1 className="text-3xl font-bold mb-6">NebuleCloud</h1>

      {/* NAVIGATION */}
      <div className="flex flex-wrap gap-3 mb-6">
        {[
          "home",
          "films",
          "anime",
          "music",
          "favorites",
          "recent",
          "settings",
        ].map((item) => (
          <button
            key={item}
            onClick={() => setTab(item)}
            className={`px-4 py-2 rounded-xl transition transform active:scale-95 hover:scale-105
              ${
                tab === item
                  ? "bg-zinc-700 text-white"
                  : "bg-zinc-900 text-zinc-300"
              }`}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
      </div>
      

      {/* SEARCH */}
      {tab !== "settings" && (
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search media..."
          className="w-full mb-6 p-3 rounded-xl bg-zinc-900 outline-none"
        />
      )}

      {/* SETTINGS PAGE */}
      {tab === "settings" && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Settings</h2>

          <button
            onClick={clearWatchHistory}
            className="px-4 py-2 bg-red-600 rounded-xl hover:scale-105 active:scale-95 transition mb-3"
          >
            Clear watch history
          </button>

          <label className="px-4 py-2 bg-blue-600 rounded-xl cursor-pointer hover:scale-105 active:scale-95 transition inline-block mt-3">
            Upload file
            <input type="file" className="hidden" onChange={handleUpload} />
          </label>

          <p className="text-zinc-400">
            Watched items: {watched.length}
          </p>
        </div>
      )}

      {/* HOME / CONTENT */}
      {tab !== "settings" && (
        <>
          {/* CONTINUE WATCHING */}
          {tab === "home" && continueWatching.length > 0 && (
            <>
              <h2 className="text-xl font-semibold mb-4">
                Continue Watching
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {continueWatching.map((item) => (
                  <div
                    key={item.id}
                    className="bg-zinc-900 rounded-2xl overflow-hidden cursor-pointer transition hover:scale-105 active:scale-95"
                    onClick={() => handleWatch(item)}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-60 object-cover"
                    />
                    <div className="p-3 font-medium">{item.title}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* EMPTY STATE */}
          {allMedia.length === 0 && (
            <p className="text-zinc-500">
              No media yet. Upload or connect a cloud source later.
            </p>
          )}

          {/* MEDIA GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredMedia.map((item) => (
              <div
                key={item.id}
                className="bg-zinc-900 rounded-2xl overflow-hidden cursor-pointer transition hover:scale-105 active:scale-95"
                onClick={() => handleWatch(item)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-60 object-cover"
                />
                <div className="p-3 font-medium">{item.title}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </main>
  );
}