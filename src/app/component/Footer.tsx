import React from 'react'

function Footer() {
  return (
            <footer className="bg-black px-8 md:px-16 py-12">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-8 pb-8 border-b border-zinc-800">
                <p className="font-bebas text-white text-3xl tracking-[5px]">
                  ZINC<span className="text-zinc-600"> STORE</span>
                </p>
                <nav className="flex flex-wrap gap-6">
                  {[["Collections","/collections"],["Lookbook","/lookbook"],["About","/about"],["Contact","/contact"]].map(([l,h]) => (
                    <a key={l} href={h}
                      className="text-zinc-400 hover:text-white text-[10px] tracking-[3px] uppercase transition-colors duration-200 font-dm">
                      {l}
                    </a>
                  ))}
                </nav>
                <div className="flex gap-4">
                  {[["IG","https://instagram.com/zincstore"],["TK","https://tiktok.com/@zincstore"],["WA","https://wa.me/2348000000000"]].map(([l,h]) => (
                    <a key={l} href={h} target="_blank" rel="noopener noreferrer"
                      className="w-9 h-9 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-500 transition-colors duration-200 text-xs font-dm font-medium">
                      {l}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-zinc-600 text-[10px] tracking-[3px] uppercase font-dm">
                  © 2025 Zinc Store — Lagos, Nigeria
                </p>
                <p className="text-zinc-700 text-[10px] tracking-[2px] uppercase font-dm">
                  Built by{" "}
                  <a href="https://ayenistudio.com" className="text-zinc-500 hover:text-zinc-300 transition-colors duration-200">
                    Ayeni Studio
                  </a>
                </p>
              </div>
            </footer> 
  )
}

export default Footer