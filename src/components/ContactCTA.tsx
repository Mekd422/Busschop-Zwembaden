"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

export default function ContactCTA() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "nieuwbouw",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulate submission delay
    setTimeout(() => {
      setStatus("success");
      setFormState({
        name: "",
        email: "",
        phone: "",
        projectType: "nieuwbouw",
        message: "",
      });
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-brand-dark text-white relative overflow-hidden">
      {/* Decorative background grid elements */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-5">
        <div className="max-w-7xl mx-auto h-full w-full px-12 border-x border-white flex justify-between">
          <div className="w-px h-full bg-white" />
          <div className="w-px h-full bg-white" />
          <div className="w-px h-full bg-white" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
          
          {/* Left Column: Contact details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-[10px] text-brand-accent tracking-[0.35em] uppercase font-bold mb-4 block">
                Contact & Advies
              </span>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-editorial leading-tight text-white mb-6">
                Start vandaag nog uw project.
              </h2>
              
              <p className="text-white/60 font-light text-sm md:text-base leading-relaxed mb-10 max-w-sm">
                Heeft u concrete plannen of wenst u deskundig advies over nieuwbouw, renovatie of zwembadfolies? Neem vrijblijvend contact op.
              </p>

              {/* Direct Links cards */}
              <div className="space-y-6">
                
                <a
                  href="tel:+3293438457"
                  className="flex items-center gap-4 group p-4 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-300"
                >
                  <div className="p-3 bg-brand-accent text-white">
                    <Phone size={18} />
                  </div>
                  <div>
                    <div className="text-[9px] font-mono text-white/40 tracking-widest uppercase">Bel ons direct</div>
                    <div className="text-sm font-semibold tracking-wider group-hover:text-brand-accent transition-colors">
                      09 343 84 57
                    </div>
                  </div>
                </a>

                <a
                  href="mailto:info@busschopzwembaden.be"
                  className="flex items-center gap-4 group p-4 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-300"
                >
                  <div className="p-3 bg-brand-accent text-white">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="text-[9px] font-mono text-white/40 tracking-widest uppercase">Mail ons voor vragen</div>
                    <div className="text-sm font-semibold tracking-wider group-hover:text-brand-accent transition-colors">
                      info@busschopzwembaden.be
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 border border-white/5 bg-white/[0.02]">
                  <div className="p-3 bg-brand-accent text-white">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div className="text-[9px] font-mono text-white/40 tracking-widest uppercase">Ons kantoor</div>
                    <div className="text-sm font-semibold tracking-wider">
                      Sint-Gerolflaan 14, 9880 Aalter
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* BTW Detail info */}
            <div className="mt-12 pt-8 border-t border-white/5 text-[10px] text-white/40 font-mono tracking-widest hidden lg:block">
              BTW BE 0772.794.347
            </div>
          </div>

          {/* Right Column: Submission Form container */}
          <div className="lg:col-span-7 bg-white/[0.02] border border-white/5 p-8 sm:p-12 relative flex flex-col justify-center">
            {status === "success" ? (
              <div className="text-center py-10 space-y-4 animate-fade-in">
                <div className="inline-flex items-center justify-center p-4 bg-brand-accent text-white rounded-full mb-2">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-2xl font-serif-editorial text-white">
                  Bedankt voor uw aanvraag!
                </h3>
                <p className="text-white/60 font-light max-w-sm mx-auto text-sm">
                  Wij hebben uw gegevens goed ontvangen en nemen binnen de 48 uur contact met u op voor een vrijblijvend gesprek.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 text-xs uppercase tracking-widest font-semibold text-brand-accent hover:text-white underline decoration-brand-accent underline-offset-4 transition-colors"
                >
                  Stuur nog een bericht
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
                      Uw Naam
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="bijv. Jan Janssens"
                      className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent text-white placeholder-white/20 transition-colors"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
                      Telefoonnummer
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formState.phone}
                      onChange={handleChange}
                      placeholder="bijv. +32 470 00 00 00"
                      className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent text-white placeholder-white/20 transition-colors"
                    />
                  </div>
                </div>

                {/* Email field */}
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
                    E-mailadres
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="bijv. jan@outlook.be"
                    className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent text-white placeholder-white/20 transition-colors"
                  />
                </div>

                {/* Project Type field */}
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
                    Type Project
                  </label>
                  <select
                    name="projectType"
                    value={formState.projectType}
                    onChange={handleChange}
                    className="w-full bg-brand-dark border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent text-white transition-colors"
                  >
                    <option value="nieuwbouw">Nieuwbouw Zwembad</option>
                    <option value="renovatie">Zwembadrenovatie</option>
                    <option value="techniek">Zwembadtechnieken / Optimalisatie</option>
                    <option value="bouwchemie">Bouwchemische behandeling</option>
                  </select>
                </div>

                {/* Message field */}
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
                    Beschrijf uw project
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Vertel ons over uw dromen, gewenste afmetingen en timing..."
                    className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent text-white placeholder-white/20 transition-colors resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full flex items-center justify-center gap-3 bg-brand-accent hover:bg-brand-accent/90 text-white text-xs uppercase tracking-widest font-semibold py-4.5 transition-all duration-300 disabled:opacity-50 cursor-pointer"
                >
                  {status === "submitting" ? (
                    <span>Versturen...</span>
                  ) : (
                    <>
                      <span>Verzend Aanvraag</span>
                      <Send size={14} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
