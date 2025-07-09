"use client";

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'; // Adjust path if needed
import Image from 'next/image';
import { Bank, Country } from '@/types/bank-data';
import { CheckIcon, CloseIcon } from './ui/icons';




// --- 2. Main Reusable Bank Listing Component ---

export const BankListing = ({ banks }: { banks: Bank[] }) => {
  const [activeCountry, setActiveCountry] = useState<Country>('Nigeria');
  const [activeBankId, setActiveBankId] = useState<string | null>(null);

  const bankRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  // Memoize filtered and sorted banks to avoid re-calculation on every render
  const { popularBanks, coverageBanks } = useMemo(() => {
    const filtered = banks.filter(bank => bank.country === activeCountry);
    return {
      popularBanks: filtered.filter(bank => bank.type === 'popular'),
      coverageBanks: filtered.filter(bank => bank.type === 'coverage'),
    };
  }, [banks, activeCountry]);

  const countries: Country[] = ['Nigeria', 'South Africa', 'Kenya'];
  const hasBanksInKenya = useMemo(() => banks.some(b => b.country === 'Kenya'), [banks]);

  // Effect to scroll the active bank into view
  useEffect(() => {
    if (activeBankId) {
      const node = bankRefs.current.get(activeBankId);
      node?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, [activeBankId]);
  
  const handleBankClick = (bankId: string) => {
    setActiveBankId(prevId => (prevId === bankId ? null : bankId));
  };
  
  return (
    <section className="pt-3 pb-16 sm:pb-24 bg-white">
      <div className="container mx-auto max-w-5xl px-4">
        {/* Country Filter Bar */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-100 p-1.5 rounded-xl shadow-inner-sm inline-flex gap-2">
            {countries.map(country => (
              <button
                key={country}
                onClick={() => {
                  setActiveCountry(country);
                  setActiveBankId(null); // Close popover on country change
                }}
                disabled={country === 'Kenya' && !hasBanksInKenya}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-300 flex items-center gap-2
                  ${activeCountry === country ? 'bg-slate-800 text-white shadow-md' : 'text-slate-600 hover:bg-gray-200'}
                  ${country === 'Kenya' && !hasBanksInKenya ? 'opacity-50 cursor-not-allowed' : ''}
                `}
              >
                <Image src={`https://flagcdn.com/w20/${country.slice(0, 2).toLowerCase()}.png`} alt={`${country} flag`} width={50} height={50} />
                {country}
              </button>
            ))}
          </div>
        </div>

        {/* Bank Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {activeCountry === 'Kenya' && !hasBanksInKenya ? (
             <p className="col-span-full text-center text-gray-500 mt-8">Coming soon</p>
          ) : (
            [...popularBanks, ...coverageBanks].map((bank) => (
              <Popover key={bank.id} open={activeBankId === bank.id} onOpenChange={(open) => !open && setActiveBankId(null)}>
                <div
                  ref={node => {
                    if (node) bankRefs.current.set(bank.id, node);
                    else bankRefs.current.delete(bank.id);
                  }}
                  className="col-span-1"
                >
                  <PopoverTrigger asChild>
                    <button
                      onClick={() => handleBankClick(bank.id)}
                      className={`group relative w-full h-32 p-4 border rounded-xl bg-white text-center flex flex-col items-center justify-center transition-all duration-300
                        ${activeBankId === bank.id ? 'border-emerald-500 ring-2 ring-emerald-200' : 'border-gray-200 lg:hover:shadow-lg lg:hover:border-gray-300'}
                      `}
                    >
                      <Image src={bank.iconUrl} alt={bank.name} width={50}  height={50} className="h-12 w-12 mb-2 object-contain" />
                      <p className="text-xs font-semibold text-slate-700">{bank.name}</p>
                      <span className={`absolute top-2 right-2 text-xs font-bold px-2 py-0.5 rounded-full ${
                        bank.type === 'popular' ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {bank.type}
                      </span>
                    </button>
                  </PopoverTrigger>

                  <PopoverContent side="bottom" align="center" className="w-[calc(100vw-2rem)] md:w-[600px] lg:w-[800px] p-8 shadow-2xl rounded-2xl" sideOffset={15}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                       <button onClick={() => setActiveBankId(null)} className="absolute -top-4 -right-4 text-gray-400 hover:text-gray-700">
                         <CloseIcon />
                       </button>
                      
                       {/* Products */}
                      <div>
                        <h4 className="font-bold text-slate-800 mb-4">Products</h4>
                        <ul className="space-y-2">
                          {bank.products.map(p => <li key={p} className="flex items-center gap-2 text-sm text-slate-600"><CheckIcon />{p}</li>)}
                        </ul>
                      </div>
                      
                      {/* Connection Methods */}
                      <div>
                        <h4 className="font-bold text-slate-800 mb-4">Connection Methods</h4>
                        <ul className="space-y-2">
                          {bank.connectMethods.map(m => <li key={m} className="flex items-center gap-2 text-sm text-slate-600"><CheckIcon />{m}</li>)}
                        </ul>
                      </div>
                      
                      {/* Accounts Supported */}
                      <div>
                        <h4 className="font-bold text-slate-800 mb-4">Accounts Supported</h4>
                        <ul className="space-y-2">
                          {bank.accountSupported.map(a => <li key={a} className="flex items-center gap-2 text-sm text-slate-600"><CheckIcon />{a}</li>)}
                        </ul>
                      </div>
                    </div>
                  </PopoverContent>
                </div>
              </Popover>
            ))
          )}
        </div>
      </div>
    </section>
  );
};