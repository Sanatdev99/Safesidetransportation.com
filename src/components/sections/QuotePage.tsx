import { useState, useEffect, useRef } from "react";
import { ChevronLeft, Info, CheckCircle2, Loader2, Plus, X } from "lucide-react";
import { Link } from 'react-router-dom';

// --- TYPESCRIPT INTERFACES ---
interface Vehicle {
  id: number;
  year: string;
  make: string;
  model: string;
  runs: string;
  trailerType: string;
}

interface MakeResult { MakeName: string; }
interface ModelResult { Model_Name: string; }

interface MapboxFeature {
  id: string;
  text: string;
  place_name: string;
}

const QuotePage = () => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [honeypot, setHoneypot] = useState("");
  
  // API States
  const [makes, setMakes] = useState<string[]>([]);
  const [models, setModels] = useState<string[]>([]);
  const [loadingModels, setLoadingModels] = useState(false);
  const [viewDate, setViewDate] = useState(new Date());

  const [vehicles, setVehicles] = useState<Vehicle[]>(() => [
    { id: Math.random(), year: "", make: "", model: "", runs: "Yes", trailerType: "Open" }
  ]);

const [formData, setFormData] = useState({
  origin: "",
  destination: "",
  pickupDate: "I'm Flexible", // This stores the label (ASAP, Flexible, etc.)
  selectedCalendarDate: "",   // This stores the specific date from the calendar
  firstName: "",
  lastName: "",
  email: "",
  phone: ""
});

  const years = Array.from({ length: 2027 - 1990 }, (_, i) => (2026 - i).toString());

  // US Phone validation: Checks for exactly 10 digits (ignoring symbols)
  const isPhoneValid = formData.phone.replace(/\D/g, "").length === 10;

  // Fetch Makes on mount
  useEffect(() => {
    const fetchMakes = async () => {
      try {
        const res = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/GetMakesForVehicleType/car?format=json`);
        const data = await res.json();
        setMakes(data.Results.map((m: MakeResult) => m.MakeName).sort());
      } catch (e) { console.error("Make API Error", e); }
    };
    fetchMakes();
  }, []);

  const fetchModels = async (year: string, make: string) => {
    if (!year || !make) return;
    setLoadingModels(true);
    try {
      const res = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMakeYear/make/${encodeURIComponent(make)}/modelyear/${year}?format=json`);
      const data = await res.json();
      setModels(data.Results.map((m: ModelResult) => m.Model_Name).sort());
    } catch (e) { console.error("Model API Error", e); }
    finally { setLoadingModels(false); }
  };

  const updateVehicle = (id: number, field: keyof Vehicle, value: string) => {
    setVehicles(prev => prev.map(v => v.id === id ? { ...v, [field]: value } : v));
  };

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError("");
    // Sends the quote to the Safe Side CRM. The CRM creates the lead and notifies the team on Telegram,
    // so no bot token is needed in the website's code.
    const CRM_URL = import.meta.env.VITE_CRM_LEADS_URL || "https://safe-side-crm.vercel.app/api/leads";
    try {
      const response = await fetch(CRM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          vehicles: vehicles.map(({ year, make, model, runs, trailerType }) => ({ year, make, model, runs, trailerType })),
          website: honeypot,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) setIsSuccess(true);
      else setSubmitError(data.error || "Something went wrong. Please call us at (630) 912-6157.");
    } catch (e) {
      console.error("Quote submit error:", e);
      setSubmitError("We couldn't send your request. Please check your connection or call us at (630) 912-6157.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const removeVehicle = (id: number) => {
    if (vehicles.length > 1) setVehicles(vehicles.filter(v => v.id !== id));
  };
  // Overall Step 3 validation
const isStep3Valid = formData.firstName && formData.lastName && formData.email.includes('@') && isPhoneValid;

  // Validation
  const isStep1Valid = vehicles.every(v => v.year && v.make && v.model);

  if (isSuccess) return <SuccessView />;

  return (
    <div className="min-h-screen bg-[#f4f7ff] pb-20 font-sans mt-10 mt-20">
      <div className="max-w-6xl mx-auto px-4">
        <button onClick={() => setStep(step - 1)} disabled={step === 1} className="flex items-center text-gray-500 text-sm font-medium mb-6 disabled:opacity-0 hover:text-gray-800 cursor-pointer">
          <ChevronLeft size={16} /> Go Back
        </button>

        <h1 className="text-4xl font-extrabold text-[#0a1633] mb-12">Car Shipping Quote</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Sidebar Navigation */}
          <div className="flex flex-col gap-6">
            <StepLink n={1} label="Vehicle Information" active={step === 1} done={step > 1} />
            <StepLink n={2} label="Origin & Destination" active={step === 2} done={step > 2} />
            <StepLink n={3} label="Get Your Quote" active={step === 3} done={step > 3} />
          </div>

          {/* Form Container */}
          <div className="md:col-span-3 bg-white rounded-lg shadow-sm border border-gray-100 p-8 md:p-12 min-h-[600px] flex flex-col relative">
            
            {/* STEP 1: VEHICLE INFO */}
            {step === 1 && (
              <div className="flex flex-col h-full animate-in fade-in duration-500">
                <h2 className="text-2xl font-bold text-[#1a2b56] mb-8">Tell us more about your Vehicle</h2>
                {vehicles.map((vh, index) => (
                  <div key={vh.id} className={`mb-10 ${index > 0 ? 'pt-8 border-t border-dashed' : ''}`}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                      <AutocompleteBox label="Select year" val={vh.year} opts={years} ph="Year" 
                        onSelect={(v) => { updateVehicle(vh.id, 'year', v); updateVehicle(vh.id, 'make', ''); updateVehicle(vh.id, 'model', ''); }} 
                      />
                      <AutocompleteBox label="Select make" val={vh.make} opts={makes} ph="Make" disabled={!vh.year} 
                        onSelect={(v) => { updateVehicle(vh.id, 'make', v); fetchModels(vh.year, v); }} 
                      />
                      <AutocompleteBox label="Select model" val={vh.model} opts={models} ph={loadingModels ? "Loading..." : "Model"} disabled={!vh.make} 
                        onSelect={(v) => updateVehicle(vh.id, 'model', v)} 
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-4">
                      <RadioSet label="Does it run?" current={vh.runs} change={(v) => updateVehicle(vh.id, 'runs', v)} opts={["Yes", "No"]} />
                      <RadioSet label="Choose the trailer type" current={vh.trailerType} change={(v) => updateVehicle(vh.id, 'trailerType', v)} opts={["Open", "Enclosed"]} />
                    </div>
                    {index > 0 && (
                      <button onClick={() => removeVehicle(vh.id)} className="flex items-center gap-1 text-red-500 text-sm font-bold mt-2 cursor-pointer hover:opacity-70">
                        <X size={14}/> Remove
                      </button>
                    )}
                  </div>
                ))}
                <button onClick={() => setVehicles([...vehicles, { id: Math.random(), year: "", make: "", model: "", runs: "Yes", trailerType: "Open" }])} 
                  className="text-gray-400 text-sm font-bold flex items-center gap-2 hover:text-gray-600 cursor-pointer w-fit mt-4">
                  <Plus size={16} /> Add another vehicle
                </button>
                <div className="mt-auto pt-10 flex justify-end">
                  <button onClick={() => setStep(2)} disabled={!isStep1Valid} className="bg-[#ff4d4d] text-white px-10 py-4 rounded font-bold uppercase shadow-lg hover:bg-red-600 transition-all disabled:bg-gray-300 cursor-pointer disabled:cursor-not-allowed">Continue To Step 2</button>
                </div>
              </div>
            )}

             {/* STEP 2: ROUTE */}
              {step === 2 && (
                <div className="flex flex-col h-full animate-in fade-in duration-500">
                  <h2 className="text-2xl font-bold text-[#1a2b56] mb-8">Where do you need to move your vehicle?</h2>
                  
                  {/* Zip/City Search Logic stays exactly the same */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                    <LocationSearch 
                      label="Origin" 
                      val={formData.origin} 
                      change={(v) => updateField("origin", v)} 
                      ph="Zip or City" 
                    />
                    <LocationSearch 
                      label="Destination" 
                      val={formData.destination} 
                      change={(v) => updateField("destination", v)} 
                      ph="Zip or City" 
                    />
                  </div>
                  
                  <h3 className="font-bold text-[#1a2b56] mb-4 text-sm">When it's ready to be picked up?</h3>
                  
                  {/* Radio buttons ONLY highlight based on the explicit click */}
                  <div className="flex gap-6 mb-6">
                    {["I'm Flexible", "ASAP", "Specific date"].map((opt) => {
                      const isSelected = formData.pickupDate === opt;

                      return (
                        <label key={opt} className="flex items-center gap-2 cursor-pointer group">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${isSelected ? 'border-red-500 bg-red-50' : 'border-gray-200'}`}>
                            {isSelected && <div className="w-3 h-3 bg-red-500 rounded-full" />}
                          </div>
                          <span className="text-sm font-semibold text-gray-600">{opt}</span>
                          <input 
                            type="radio" 
                            className="hidden" 
                            checked={isSelected}
                            onChange={() => updateField("pickupDate", opt)} 
                          />
                        </label>
                      );
                    })}
                  </div>

                  {/* Calendar selection - It stores the date but does NOT move the red dots above */}
                  <div className="mt-4">
                    <Calendar 
                      viewDate={viewDate} 
                      setViewDate={setViewDate} 
                      current={formData.selectedCalendarDate} 
                      onSelect={(d) => updateField("selectedCalendarDate", d)} 
                    />
                    {formData.selectedCalendarDate && (
                      <p className="mt-2 text-[#ff4d4d] text-xs font-bold">
                        📅 Calendar Selection: {formData.selectedCalendarDate}
                      </p>
                    )}
                  </div>

                  <div className="mt-auto flex justify-end">
                    <button 
                      onClick={() => setStep(3)} 
                      disabled={!formData.origin || !formData.destination} 
                      className="bg-[#ff4d4d] text-white px-10 py-4 rounded font-bold uppercase shadow-lg hover:bg-red-600 cursor-pointer disabled:bg-gray-300"
                    >
                      Continue To Step 3
                    </button>
                  </div>
                </div>
              )}

            {/* STEP 3: CONTACT */}
            
            {step === 3 && (
              <div className="flex flex-col h-full animate-in fade-in duration-500">
                <h2 className="text-2xl font-bold text-[#1a2b56] mb-2">Save your profile to get your quotes!</h2>
                <p className="text-gray-400 text-sm mb-8">Your privacy means everything to us!</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 mb-8">
                  <InputBox label="First Name" val={formData.firstName} change={(v) => updateField("firstName", v)} ph="John" />
                  <InputBox label="Last Name" val={formData.lastName} change={(v) => updateField("lastName", v)} ph="Doe" />
                  <InputBox label="Email Address" val={formData.email} change={(v) => updateField("email", v)} ph="example@mail.com" info />
                  
                  <div className="flex flex-col">
                    <InputBox label="Phone Number" val={formData.phone} change={(v) => updateField("phone", v)} ph="(555) 000-0000" info />
                    {formData.phone && !isPhoneValid && (
                      <span className="text-[10px] text-red-500 font-bold mt-1">Please enter a valid 10-digit US number</span>
                    )}
                  </div>
                </div>

                {/* --- CONSENT SECTION START --- */}
                <div className="flex gap-3 mb-4 items-start">
                  <input 
                    type="checkbox" 
                    id="consent-check" 
                    className="mt-1 w-5 h-5 accent-[#ff4d4d] cursor-pointer"
                    required 
                  />
                    <label htmlFor="consent-check" className="text-[12px] text-gray-600 leading-snug cursor-pointer">
                    By clicking here you agree to receive text msgs from Safe Side Transportation Inc. 
                    Msg & data rates may apply. Msg frequency varies. Reply STOP to stop, HELP for help. 
                    See our privacy policy <Link to="/privacy-policy" className="text-blue-600 underline hover:text-red-500">here</Link>.
                  </label>
                </div>
                
                <p className="text-[11px] text-gray-400 italic mb-4">
                  *We do not do promotional texts. You’ll be contacted only regarding your quote.
                </p>
                {/* --- CONSENT SECTION END --- */}

                {/* Hidden from people; bots that fill every field get ignored */}
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
                  value={honeypot} onChange={e => setHoneypot(e.target.value)}
                  style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
                {submitError && <p className="mt-4 text-sm text-red-600" role="alert">{submitError}</p>}

                <div className="mt-auto pt-8 flex justify-between items-center">
                  <button onClick={() => setStep(2)} className="text-gray-400 font-bold flex items-center gap-1 hover:text-gray-600 cursor-pointer">
                    <ChevronLeft size={16}/> Back
                  </button>
                  
                  <button 
                    onClick={handleSubmit} 
                    disabled={!isStep3Valid || isSubmitting} 
                    className="bg-[#ff4d4d] text-white px-10 py-4 rounded font-bold uppercase shadow-xl flex items-center gap-3 hover:bg-red-600 cursor-pointer disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? <Loader2 className="animate-spin" /> : "View Instant Quotes"}
                  </button>
                </div>
              </div>
            )}
          
            
          </div>
        </div>
      </div>
    </div>
  );
};

// --- SUB-COMPONENTS ---

const AutocompleteBox = ({ label, val, opts, onSelect, ph, disabled }: { label: string, val: string, opts: string[], onSelect: (v: string) => void, ph: string, disabled?: boolean }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const filtered = opts.filter(o => o.toLowerCase().includes(query.toLowerCase())).slice(0, 50);

  useEffect(() => {
    const click = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", click);
    return () => document.removeEventListener("mousedown", click);
  }, []);

  return (
    <div className="flex flex-col gap-2 relative" ref={ref}>
      <label className="text-xs font-bold text-gray-700">{label}</label>
      <div className={`flex items-center border border-gray-200 rounded px-4 py-3 bg-white transition-all ${disabled ? 'bg-gray-50' : 'focus-within:border-red-400 cursor-pointer'}`} onClick={() => !disabled && setOpen(true)}>
        <input disabled={disabled} className="w-full outline-none text-sm text-gray-700 bg-transparent cursor-pointer" placeholder={ph} value={open ? query : val} onChange={(e) => setQuery(e.target.value)} />
        <ChevronLeft size={16} className={`text-gray-400 transition-transform ${open ? 'rotate-90' : '-rotate-90'}`} />
      </div>
      {open && (
        <div className="absolute top-full left-0 w-full bg-white border border-gray-100 shadow-2xl z-[100] max-h-60 overflow-y-auto mt-1 rounded-md">
          {filtered.map(o => (
            <div key={o} className="px-4 py-3 text-sm text-gray-700 hover:bg-red-50 cursor-pointer border-b border-gray-50 last:border-none" onClick={() => { onSelect(o); setOpen(false); setQuery(""); }}>{o}</div>
          ))}
        </div>
      )}
    </div>
  );
};

const LocationSearch = ({ label, val, change, ph }: { label: string, val: string, change: (v: string) => void, ph: string }) => {
  const [suggestions, setSuggestions] = useState<MapboxFeature[]>([]);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;

const handleSearch = async (query: string) => {
    change(query);
    if (query.length < 3) return setSuggestions([]);
    try {
      // We added &country=us here to restrict to USA only
      const res = await fetch(`https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json?access_token=${MAPBOX_TOKEN}&country=us&types=postcode,place&limit=5`);
      const data = await res.json();
      setSuggestions(data.features || []);
      setOpen(true);
    } catch (e) { console.error("Mapbox Error:", e); }
  };

  return (
    <div className="flex flex-col gap-2 relative" ref={ref}>
      <label className="text-xs font-bold text-gray-700">{label}</label>
      <div className="flex items-center border border-gray-200 rounded px-4 py-3 bg-white focus-within:border-red-400 shadow-sm transition-all">
        <input className="flex-1 outline-none text-sm text-gray-700" placeholder={ph} value={val} onChange={(e) => handleSearch(e.target.value)} />
        <Info size={14} className="text-gray-300" />
      </div>
      {open && suggestions.length > 0 && (
        <div className="absolute top-full left-0 w-full bg-white border border-gray-100 shadow-2xl z-[100] mt-1 rounded-md overflow-hidden">
          {suggestions.map(f => (
            <div key={f.id} className="px-4 py-3 text-sm text-gray-700 hover:bg-red-50 cursor-pointer border-b border-gray-50" onClick={() => { change(f.place_name); setOpen(false); }}>
              <span className="font-bold">{f.text}</span> <span className="text-gray-400 ml-2">{f.place_name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

interface CalendarProps {
  viewDate: Date;
  setViewDate: (date: Date) => void;
  current: string;
  onSelect: (date: string) => void;
}

const Calendar = ({ viewDate, setViewDate, current, onSelect }: CalendarProps) => {
  const daysInMonth = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0).getDate();
  const firstDay = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1).getDay();
  
  return (
    <div className="border border-gray-100 rounded-lg p-5 w-80 shadow-md bg-white">
      <div className="flex justify-between items-center mb-5">
        <ChevronLeft size={18} className="text-gray-400 cursor-pointer" onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))} />
        <div className="font-bold text-sm text-[#1a2b56]">{viewDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</div>
        <ChevronLeft size={18} className="text-gray-400 rotate-180 cursor-pointer" onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))} />
      </div>
      <div className="grid grid-cols-7 text-[11px] font-bold text-gray-400 text-center mb-3">
        {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => <div key={d}>{d}</div>)}
      </div>
      <div className="grid grid-cols-7 text-xs text-center gap-y-1">
        {Array.from({ length: firstDay }).map((_, i) => <div key={i} />)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const dStr = `${viewDate.toLocaleString('default', { month: 'short' })} ${day}, ${viewDate.getFullYear()}`;
          return (
            <button key={day} onClick={() => onSelect(dStr)} className={`p-2 rounded-md cursor-pointer transition-all ${current === dStr ? 'bg-[#ff4d4d] text-white' : 'hover:bg-red-50 text-gray-700'}`}>{day}</button>
          );
        })}
      </div>
    </div>
  );
};

const SuccessView = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#f4f7ff]">
    <div className="bg-white p-12 rounded-2xl shadow-xl text-center max-w-md">
      <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />
      <h2 className="text-3xl font-bold text-[#1a2b56] mb-4">Success!</h2>
      <p className="text-gray-500 mb-8">Your request has been sent to our transport specialists.</p>
      <button onClick={() => window.location.reload()} className="bg-[#ff4d4d] text-white px-8 py-3 rounded-md font-bold cursor-pointer">Back to Home</button>
    </div>
  </div>
);

const StepLink = ({ n, label, active, done }: { n: number, label: string, active: boolean, done: boolean }) => (
  <div className={`flex items-center gap-4 transition-all ${active ? 'text-[#3b5998]' : done ? 'text-gray-400' : 'text-gray-300'}`}>
    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border-2 ${active ? 'border-[#3b5998] bg-[#3b5998] text-white' : done ? 'border-green-500 bg-green-500 text-white' : 'border-gray-200'}`}>{done ? "✓" : n}</div>
    <span className={`text-md font-bold ${active ? 'opacity-100' : 'opacity-60'}`}>{label}</span>
  </div>
);

const RadioSet = ({ label, opts, current, change }: { label: string, opts: string[], current: string, change: (v: string) => void }) => (
  <div className="flex flex-col gap-3">
    <label className="text-xs font-bold text-gray-700">{label}</label>
    <div className="flex gap-6">
      {opts.map((o: string) => ( // Added : string here
        <label key={o} className="flex items-center gap-2 cursor-pointer group">
          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${current === o ? 'border-red-500 bg-red-50' : 'border-gray-200'}`}>
            {current === o && <div className="w-3 h-3 bg-red-500 rounded-full" />}
          </div>
          <span className="text-sm font-semibold text-gray-600">{o}</span>
          <input type="radio" className="hidden" checked={current === o} onChange={() => change(o)} />
        </label>
      ))}
    </div>
  </div>
);
interface InputBoxProps {
  label: string;
  val: string;
  change: (v: string) => void;
  ph: string;
  info?: boolean;
}

const InputBox = ({ label, val, change, ph, info }: InputBoxProps) => (
  <div className="flex flex-col gap-2">
    <label className="text-xs font-bold text-gray-700">{label}</label>
    <div className="flex items-center border border-gray-200 rounded px-4 py-4 bg-white focus-within:border-red-400 transition-all">
      <input className="flex-1 outline-none text-sm text-gray-700" placeholder={ph} value={val} onChange={(e) => change(e.target.value)} />
      {info && <Info size={14} className="text-gray-300" />}
    </div>
  </div>
);

export default QuotePage;