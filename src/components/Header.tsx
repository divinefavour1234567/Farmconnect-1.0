/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { UserType, Language, DIALECT_LABELS } from "../types";
import { Sprout, Users, HeartHandshake, Globe } from "lucide-react";

interface HeaderProps {
  currentUserType: UserType;
  onChangeUserType: (type: UserType) => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
}

export default function Header({
  currentUserType,
  onChangeUserType,
  language,
  onChangeLanguage
}: HeaderProps) {
  const label = DIALECT_LABELS[language] || DIALECT_LABELS.en;

  const dialects: { code: Language; label: string; flag: string }[] = [
    { code: "en", label: "English", flag: "🇳🇬 EN" },
    { code: "ha", label: "Hausa", flag: "🇳🇬 HA" },
    { code: "yo", label: "Yoruba", flag: "🇳🇬 YO" },
    { code: "ig", label: "Igbo", flag: "🇳🇬 IG" }
  ];

  const userRoles: { type: UserType; label: string; icon: React.ReactNode; color: string; desc: string }[] = [
    {
      type: "Farmer",
      label: label.roleFarmer,
      icon: <Sprout className="w-5 h-5" />,
      color: "bg-emerald-100 text-emerald-800 border-emerald-300 ring-emerald-550",
      desc: "Sell crops & get AI fair pricing"
    },
    {
      type: "Buyer",
      label: label.roleBuyer,
      icon: <Users className="w-5 h-5" />,
      color: "bg-amber-100 text-amber-800 border-amber-300 ring-amber-550",
      desc: "Source farm harvests directly"
    },
    {
      type: "Transporter",
      label: label.roleTransporter,
      icon: <HeartHandshake className="w-5 h-5" />,
      color: "bg-sky-100 text-sky-800 border-sky-300 ring-sky-550",
      desc: "Deliver food across states"
    }
  ];

  return (
    <header className="bg-gradient-to-r from-emerald-800 via-emerald-900 to-stone-900 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 py-5 sm:px-6 lg:px-8">
        
        {/* Top bar with Logo & Language Toggle */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-emerald-700/50 pb-5">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500 p-2.5 rounded-2xl shadow-inner text-stone-950 flex items-center justify-center animate-pulse">
              <Sprout className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 id="app-title" className="text-3xl font-extrabold tracking-tight font-sans text-emerald-100 flex items-center gap-2">
                FarmConnect
              </h1>
              <p className="text-xs text-emerald-300 font-mono tracking-wider uppercase">
                {label.tagline}
              </p>
            </div>
          </div>

          {/* Dialect Selector Panel */}
          <div className="flex items-center gap-2 bg-stone-850/80 p-1.5 rounded-xl border border-emerald-700/40">
            <div className="flex items-center gap-1.5 px-2 text-emerald-300 text-xs font-mono font-bold">
              <Globe className="w-3.5 h-3.5" />
              <span>{label.language}:</span>
            </div>
            <div className="flex gap-1">
              {dialects.map((lang) => (
                <button
                  key={lang.code}
                  id={`btn-lang-${lang.code}`}
                  onClick={() => onChangeLanguage(lang.code)}
                  className={`px-2.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    language === lang.code
                      ? "bg-emerald-600 text-white shadow"
                      : "text-stone-300 hover:bg-stone-800 hover:text-white"
                  }`}
                >
                  {lang.flag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Big accessible navigation cards for Nigeria low-literacy users */}
        <div className="mt-5">
          <h2 id="role-selector-label" className="text-xs font-bold text-emerald-300 uppercase tracking-widest text-center sm:text-left mb-3">
            Select Your Role in the Market / Zaɓi aikin ku a kasuwa:
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {userRoles.map((role) => {
              const isActive = currentUserType === role.type;
              return (
                <button
                  key={role.type}
                  id={`btn-role-${role.type.toLowerCase()}`}
                  onClick={() => onChangeUserType(role.type)}
                  className={`p-3.5 rounded-2xl border text-left transition-all relative flex items-center gap-4 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-400 ${
                    isActive
                      ? "bg-white text-stone-900 border-white shadow-lg ring-3 scale-[1.02]"
                      : "bg-emerald-950/40 text-emerald-100 border-emerald-800/60 hover:bg-emerald-900/40"
                  }`}
                >
                  <div className={`p-3 rounded-xl transition-colors ${
                    isActive ? "bg-emerald-800 text-white" : "bg-emerald-900/60 text-emerald-200"
                  }`}>
                    {role.icon}
                  </div>
                  <div className="flex-1">
                    <span className="block font-bold text-sm tracking-wide">
                      {role.label}
                    </span>
                    <span className={`block text-xs ${isActive ? "text-stone-500" : "text-emerald-300/80"}`}>
                      {role.desc}
                    </span>
                  </div>
                  {isActive && (
                    <span className="absolute top-2 right-2 text-emerald-600 block bg-emerald-100 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full font-mono font-bold">
                      Active
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </header>
  );
}
