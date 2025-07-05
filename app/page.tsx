"use client";

import type React from "react";

import { useState } from "react";
import {
  Scissors,
  Link2,
  Sparkles,
  Rocket,
  CheckCircle,
  XCircle,
  Copy,
  Heart,
  DollarSign,
  ExternalLink,
  HandHeart,
} from "lucide-react";
import {
  DoodleChain,
  DoodleArrow,
  DoodleStars,
  DoodleLinkIcon,
} from "@/components/DoodleElements";

export default function Home() {
  const [url, setUrl] = useState("");
  const [short, setShort] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setShort("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error("API error:", res.status, errorText);
        setMessage("Gagal mempersingkat URL");
        return;
      }

      const data = await res.json();
      if (data.short) {
        setShort(`${window.location.origin}/${data.short}`);
        setMessage(data.message || "Berhasil mempersingkat URL");
      } else {
        setMessage(data.message || "Terjadi kesalahan");
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setMessage("Terjadi kesalahan saat menghubungi server");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async () => {
    if (short) {
      await navigator.clipboard.writeText(short);
      setMessage("Link berhasil disalin!");
    }
  };

  return (
    <main className="min-h-screen relative overflow-hidden bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50">
      <DoodleChain />
      <DoodleArrow />
      <DoodleStars />

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          {/* Header Section */}
          <div className="text-center mb-12 bounce-in-animation">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <DoodleLinkIcon />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#f9ca24] rounded-full flex items-center justify-center">
                  <Scissors className="w-3 h-3 text-gray-800" />
                </div>
              </div>
            </div>

            <h1 className="text-4xl md:text-6xl font-black mb-4 bg-gradient-to-r from-[#ff6b6b] via-[#4ecdc4] to-[#6c5ce7] bg-clip-text text-transparent">
              Nyingkat
            </h1>

            <p className="text-lg md:text-xl text-gray-600 font-medium max-w-lg mx-auto leading-relaxed">
              Mempersingkat link atau URL website agar{" "}
              <span className="relative">
                <span className="bg-[#f9ca24] px-2 py-1 rounded-lg font-bold text-gray-800 transform -rotate-1 inline-block">
                  singkat
                </span>
              </span>{" "}
              dan{" "}
              <span className="relative">
                <span className="bg-[#4ecdc4] px-2 py-1 rounded-lg font-bold text-white transform rotate-1 inline-block">
                  jelas
                </span>
              </span>
            </p>
          </div>

          {/* Form Section */}
          <form
            onSubmit={handleSubmit}
            className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border-4 border-dashed border-[#ff6b6b]/30 space-y-6 transform hover:scale-[1.02] transition-all duration-300"
          >
            <div className="relative">
              <label
                htmlFor="url"
                className="text-sm font-bold text-gray-700 mb-2 flex items-center space-x-2"
              >
                <Link2 className="w-4 h-4" />
                <span>Masukkan URL yang ingin dipersingkat</span>
              </label>
              <input
                id="url"
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://contoh-website-yang-sangat-panjang.com/halaman/subhalaman"
                className="w-full p-4 text-lg border-3 border-[#4ecdc4] rounded-2xl focus:border-[#ff6b6b] focus:ring-4 focus:ring-[#ff6b6b]/20 outline-none transition-all duration-300 bg-white/90"
                required
              />
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#6c5ce7] rounded-full flex items-center justify-center transform rotate-12">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#ff6b6b] to-[#4ecdc4] text-white font-bold text-xl py-4 px-8 rounded-2xl hover:from-[#ff5252] hover:to-[#26d0ce] transform hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Memproses...</span>
                </div>
              ) : (
                <span className="flex items-center justify-center space-x-2">
                  <Scissors className="w-5 h-5" />
                  <span>Nyingkat Link</span>
                  <Rocket className="w-5 h-5" />
                </span>
              )}
            </button>

            {/* Results Section */}
            {message && (
              <div
                className={`p-4 rounded-2xl border-2 border-dashed bounce-in-animation ${
                  short
                    ? "bg-green-50 border-green-300 text-green-800"
                    : "bg-red-50 border-red-300 text-red-800"
                }`}
              >
                <div className="flex items-center space-x-2">
                  {short ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <XCircle className="w-5 h-5" />
                  )}
                  <span className="font-medium">{message}</span>
                </div>
              </div>
            )}

            {short && (
              <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-2xl border-3 border-dashed border-green-300 bounce-in-animation">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-bold text-green-800 flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5" />
                    <span>Link Berhasil Dipersingkat!</span>
                  </span>
                </div>

                <div className="bg-white p-4 rounded-xl border-2 border-green-200 mb-4">
                  <a
                    href={short}
                    className="text-[#45b7d1] font-mono text-lg hover:text-[#ff6b6b] transition-colors duration-300 break-all"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {short}
                  </a>
                </div>

                <button
                  onClick={copyToClipboard}
                  className="w-full bg-gradient-to-r from-[#6c5ce7] to-[#45b7d1] text-white font-bold py-3 px-6 rounded-xl hover:from-[#5f3dc4] hover:to-[#339af0] transform hover:scale-105 active:scale-95 transition-all duration-300 shadow-md flex items-center justify-center space-x-2"
                >
                  <Copy className="w-4 h-4" />
                  <span>Salin Link</span>
                </button>
              </div>
            )}
          </form>

          {/* Footer */}
          <div className="text-center mt-12 text-gray-500">
            <p className="flex items-center justify-center space-x-2">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 animate-pulse fill-current" />
              <span>
                by{" "}
                <a
                  href="https://github.com/koreoxy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Koreoxy
                </a>
              </span>
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://tako.id/Saixkoreoxy"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gradient-to-r from-[#f9ca24] to-[#ff6b6b] text-white font-medium text-sm py-1.5 px-4 rounded-full hover:from-[#f39c12] hover:to-[#e74c3c] transform hover:scale-105 active:scale-95 transition-all duration-300 shadow-md hover:shadow-lg flex items-center space-x-1.5"
              >
                <HandHeart className="w-4 h-4 group-hover:animate-bounce" />
                <span>Dukung Project Ini</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
