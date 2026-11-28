import React, { useState } from 'react';
import { 
  Sparkles, Check, HelpCircle, ChevronRight, User, Mail, ShieldAlert,
  Sliders, MessageSquare, TableProperties, LineChart, Layers, HelpCircle as HelpIcon,
  Flame, Layout, Grid, Compass, ArrowRight, Eye, RefreshCw
} from 'lucide-react';
import { 
  Button, Input, TextArea, Checkbox, Toggle, Dropdown, Card, CardHeader, CardBody, CardFooter,
  Dialog, Drawer, Table, Chart, Badge, Alert, Tooltip, Tabs, Pagination, Breadcrumbs, Search 
} from './UI';

interface ShowcaseViewProps {
  language: 'en' | 'si' | 'ta';
}

export default function ShowcaseView({ language }: ShowcaseViewProps) {
  // State for search
  const [searchValue, setSearchValue] = useState('');
  const [selectedFarmer, setSelectedFarmer] = useState<any>(null);
  
  // State for toggles/checkboxes
  const [toggleVal, setToggleVal] = useState(true);
  const [checkboxVal, setCheckboxVal] = useState(false);
  
  // State for dropdown
  const [dropdownVal, setDropdownVal] = useState('emerald');
  
  // State for dialog & drawer
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  // State for active tab
  const [activeTab, setActiveTab] = useState('overview');
  
  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);

  // State for interactive form experience
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formPH, setFormPH] = useState('7.0');
  const [formCrop, setFormCrop] = useState('paddy');
  const [formNotes, setFormNotes] = useState('');
  const [formTerms, setFormTerms] = useState(false);
  
  // Real-time error messages / validation feedback states
  const [formTouched, setFormTouched] = useState<Record<string, boolean>>({});
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);
  const [formSubmittedSuccessfully, setFormSubmittedSuccessfully] = useState(false);

  // Live validator checks
  const isPhoneValid = formPhone.match(/^07\d{8}$/) !== null;
  const isPHValid = !isNaN(parseFloat(formPH)) && parseFloat(formPH) >= 0 && parseFloat(formPH) <= 14;
  const isNotesValid = formNotes.trim().length >= 10;
  const isNameValid = formName.trim().length >= 3;
  const isFormValid = isNameValid && isPhoneValid && isPHValid && isNotesValid && formTerms;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormTouched({ name: true, phone: true, ph: true, notes: true, terms: true });
    
    if (!isFormValid) return;
    
    setIsFormSubmitting(true);
    setFormSubmittedSuccessfully(false);
    
    setTimeout(() => {
      setIsFormSubmitting(false);
      setFormSubmittedSuccessfully(true);
    }, 1500);
  };

  const handleFieldBlur = (field: string) => {
    setFormTouched(prev => ({ ...prev, [field]: true }));
  };

  const getPHStatus = () => {
    const val = parseFloat(formPH);
    if (isNaN(val) || val < 0 || val > 14) return { text: "Invalid pH level scale (0 - 14)", color: "text-rose-400" };
    if (val < 6.0) return { text: "Acidic soil profile (Needs dolomite/lime buffer treatment)", color: "text-amber-400" };
    if (val > 7.8) return { text: "Alkaline soil profile (Sulfur buffering recommended)", color: "text-blue-400" };
    return { text: "Optimal soil neutrality for healthy plant root absorption", color: "text-emerald-400" };
  };

  // Translations for headings
  const labels = {
    en: {
      title: "Sarunena Design System Sandbox",
      subtitle: "Unified component library sharing identical visual language, consistent margins, and dynamic glows.",
      catButtons: "Buttons & Action Nodes",
      catInputs: "Inputs & Form Fields",
      catDropdowns: "Custom Dropdowns & Selects",
      catCards: "Elevated Glass Cards",
      catOverlay: "Dialogs, Drawers & Portals",
      catData: "Tables & Grid Visualizations",
      catBadges: "Semantic Badges",
      catAlerts: "Contextual Alerts",
      catNavigation: "Tabs, Paths & Menus",
      catIndicators: "Tooltips & Pagination",
      catSearch: "Capsule Search Elements",
      testLabel: "Try Interactive Elements:"
    },
    si: {
      title: "සරුනැණ සංරචක පද්ධතිය",
      subtitle: "සම්පූර්ණ මෙවලම් කට්ටලයම එකම දෘශ්‍ය ශෛලියකින්, නිවැරදි පරතරයකින් සහ සජීවී ආලෝකකරණයන්ගෙන් සමන්විත වේ.",
      catButtons: "බොත්තම් සහ ක්‍රියාකාරී මෙවලම්",
      catInputs: "ආදාන සහ පෝරම ක්ෂේත්‍ර",
      catDropdowns: "තේරීම් ලැයිස්තු සහ මෙනු",
      catCards: "වීදුරුමය පසුබිම් සහිත පැනල",
      catOverlay: "සංවාද පැනල සහ ස්ලයිඩර්",
      catData: "වගු සහ ප්‍රස්ථාර දත්ත",
      catBadges: "වර්ණවත් ලේබල",
      catAlerts: "පණිවිඩ සහ අනතුරු ඇඟවීම්",
      catNavigation: "ටැබ්, මාර්ග සහ මෙනු",
      catIndicators: "උදව් පෙට්ටි සහ පිටු අංක",
      catSearch: "සෙවුම් පෙට්ටි",
      testLabel: "අන්තර්ක්‍රියාකාරී මෙවලම් උත්සාහ කරන්න:"
    },
    ta: {
      title: "வடிவமைப்பு கணினி காட்சி",
      subtitle: "ஒரே மாதிரியான காட்சி மொழி, சீரான விளிம்புகள் மற்றும் மாறும் பளபளப்புகளைப் பகிர்ந்து கொள்ளும் கூறு நூலகம்.",
      catButtons: "பொத்தான்கள் மற்றும் செயல்கள்",
      catInputs: "உள்ளீடுகள் & படிவங்கள்",
      catDropdowns: "தனிப்பயன் கீழிறங்கு பட்டியல்கள்",
      catCards: "மெருகூட்டப்பட்ட கண்ணாடி அட்டைகள்",
      catOverlay: "உரையாடல்கள் & இழுப்பறைகள்",
      catData: "அட்டவணைகள் மற்றும் வரைபடங்கள்",
      catBadges: "நிலை பேட்ஜ்கள்",
      catAlerts: "சூழல் விழிப்பூட்டல்கள்",
      catNavigation: "தாவல்கள், பாதைகள் & மெனுக்கள்",
      catIndicators: "கருவிக்குறிப்புகள் & பக்கமாக்கல்",
      catSearch: "தேடல் கூறுகள்",
      testLabel: "ஊடாடும் கூறுகளை முயற்சிக்கவும்:"
    }
  }[language];

  // Dummy table configuration
  const tableColumns = [
    { header: "Farmer Name", accessor: (row: any) => (
      <div className="flex items-center gap-2.5">
        <span className="w-6 h-6 rounded-lg bg-[var(--primary-color)]/20 text-[var(--primary-color)] flex items-center justify-center font-bold text-xs">{row.name[0]}</span>
        <span className="font-bold text-white">{row.name}</span>
      </div>
    )},
    { header: "District", accessor: "district" },
    { header: "Yield (kg)", accessor: "yield" },
    { header: "Status", accessor: (row: any) => (
      <Badge variant={row.status === 'Active' ? 'success' : row.status === 'Critical' ? 'error' : 'warning'}>
        {row.status}
      </Badge>
    )}
  ];

  const tableData = [
    { id: 1, name: "Siriwardena Perera", district: "Anuradhapura", yield: "4,500", status: "Active" },
    { id: 2, name: "Selvaraj Pillai", district: "Jaffna", yield: "3,100", status: "Warning" },
    { id: 3, name: "Anura Bandara", district: "Polonnaruwa", yield: "5,800", status: "Active" },
    { id: 4, name: "Zuhair Naleem", district: "Ampara", yield: "1,200", status: "Critical" }
  ];

  // Dummy chart data
  const chartData = [
    { label: "Maha Harvest (稻谷)", value: 480 },
    { label: "Yala Harvest (யால)", value: 360 },
    { label: "Organic Compost", value: 240 },
    { label: "Fuel Subsidies", value: 180 }
  ];

  // Dropdown option data
  const dropdownOptions = [
    { value: 'emerald', label: 'Deep Forest & Ivory (සරු)', icon: Sparkles },
    { value: 'gold', label: 'Harvest Gold & Slate (අස්වනු)', icon: Sliders },
    { value: 'clay', label: 'Clay Soils & Ivory (පස)', icon: Layers },
    { value: 'ocean', label: 'Monsoon Slate (දියවර)', icon: Compass }
  ];

  const tabItems = [
    { id: 'overview', label: 'Overview', icon: Layout },
    { id: 'components', label: 'All Components', icon: Grid },
    { id: 'form-demo', label: 'Smart Form Experience', icon: Sliders },
    { id: 'feedback', label: 'Direct Alerts', icon: MessageSquare }
  ];

  return (
    <div className="space-y-8 animate-fade-in text-left max-w-6xl mx-auto px-1 sm:px-4">
      {/* 1. HERO DESCRIPTION */}
      <div className="relative overflow-hidden bg-slate-900/50 rounded-3xl border border-slate-800 p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-pink-500/10 border border-pink-500/20 text-pink-400">
            <Sparkles className="h-3 w-3 animate-pulse" /> UX Redesign Completed
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-sans font-black tracking-tight text-[#FAF7F2]">
            {labels.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-medium leading-relaxed">
            {labels.subtitle}
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => setIsDrawerOpen(true)} iconLeft={<Sliders className="h-4 w-4" />}>
            Open Drawer
          </Button>
          <Button variant="primary" onClick={() => setIsDialogOpen(true)} iconLeft={<Flame className="h-4 w-4" />}>
            Trigger Modal
          </Button>
        </div>
      </div>

      {/* 2. DEMO SEARCH BOX & BREADCRUMBS */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/30 p-4 rounded-2xl border border-slate-800/60">
        <Breadcrumbs 
          items={[
            { label: "Sarunena OS", onClick: () => {} },
            { label: "Design System", onClick: () => {} },
            { label: "Showcase" }
          ]} 
        />
        <Search 
          value={searchValue} 
          onChange={setSearchValue} 
          placeholder="Search components live..." 
        />
      </div>

      {/* 3. DEMO TABS */}
      <div className="w-full">
        <Tabs items={tabItems} activeId={activeTab} onChange={setActiveTab} variant="underline" />
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Visual Guidelines */}
          <Card>
            <CardHeader>
              <h3 className="text-base font-black uppercase tracking-wider text-white">Prism Design Principles</h3>
            </CardHeader>
            <CardBody className="space-y-3.5 text-xs text-slate-300 leading-relaxed">
              <p>
                Our redesigned component library employs a sleek, state-of-the-art cinematic aesthetic centered on consistency and high-fidelity interaction.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong className="text-white">Identical Design Language:</strong> Uniform slate dark bases, warm ivory accents, and responsive border glows that match the chosen agricultural theme.</li>
                <li><strong className="text-white">Consistent Radius:</strong> Structured use of 12px <code className="text-pink-400 bg-slate-950 px-1 py-0.5 rounded font-mono">rounded-xl</code> for actionable inputs/buttons, and 16px <code className="text-pink-400 bg-slate-950 px-1 py-0.5 rounded font-mono">rounded-2xl</code> for content containers.</li>
                <li><strong className="text-white">Fluid Interaction:</strong> Standardized active touch presses, subtle hover elevation, and gorgeous Framer Motion sliding underlines.</li>
                <li><strong className="text-white">Visual Honesty:</strong> No cluttered simulation coordinates or artificial logs—only clean, human, and modern labels.</li>
              </ul>
            </CardBody>
          </Card>

          {/* Card 2: Interactive Playground */}
          <Card>
            <CardHeader>
              <h3 className="text-base font-black uppercase tracking-wider text-white">{labels.testLabel}</h3>
            </CardHeader>
            <CardBody className="space-y-5">
              <div className="flex flex-wrap gap-4 items-center">
                <Toggle checked={toggleVal} onChange={setToggleVal} label="Interactive Toggle" />
                <Checkbox checked={checkboxVal} onChange={(e) => setCheckboxVal(e.target.checked)} label="Interactive Checkbox" />
              </div>
              <div className="space-y-2 text-xs">
                <p className="font-bold text-slate-400">Current Values:</p>
                <div className="grid grid-cols-2 gap-2 font-mono text-slate-300 bg-black/35 p-3 rounded-xl border border-white/5">
                  <div>Toggle State: <span className={toggleVal ? "text-emerald-400" : "text-rose-400"}>{toggleVal ? "ON" : "OFF"}</span></div>
                  <div>Checkbox State: <span className={checkboxVal ? "text-emerald-400" : "text-rose-400"}>{checkboxVal ? "TRUE" : "FALSE"}</span></div>
                </div>
              </div>
              <Dropdown
                label={labels.catDropdowns}
                options={dropdownOptions}
                value={dropdownVal}
                onChange={setDropdownVal}
              />
            </CardBody>
          </Card>
        </div>
      )}

      {/* 4. COMPONENT VAULT SECTION */}
      {(activeTab === 'components' || activeTab === 'overview') && (
        <div className="space-y-8">
          
          {/* BUTTONS DEMO */}
          <Card>
            <CardHeader>
              <h3 className="text-base font-black uppercase tracking-wider text-white flex items-center gap-2">
                <span>⚡</span> {labels.catButtons}
              </h3>
            </CardHeader>
            <CardBody className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">Primary Button</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="warning">Warning Node</Button>
                <Button variant="danger">Danger Alert</Button>
                <Button variant="ghost">Ghost State</Button>
                <Button variant="link">Link Element</Button>
              </div>
              <div className="flex flex-wrap gap-3 items-center pt-2">
                <Button variant="primary" size="sm">Small Act</Button>
                <Button variant="primary" size="md">Medium Base</Button>
                <Button variant="primary" size="lg">Large Segment</Button>
                <Button variant="secondary" loading>Saving...</Button>
              </div>
            </CardBody>
          </Card>

          {/* INPUTS & FIELDS DEMO */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <h3 className="text-base font-black uppercase tracking-wider text-white flex items-center gap-2">
                  <span>✏️</span> {labels.catInputs}
                </h3>
              </CardHeader>
              <CardBody className="space-y-4">
                <Input 
                  label="Full Name Input" 
                  placeholder="Enter farmer name..." 
                  iconLeft={<User className="h-4 w-4" />}
                />
                <Input 
                  label="Email Field" 
                  placeholder="Enter email address..." 
                  type="email" 
                  iconLeft={<Mail className="h-4 w-4" />}
                  helperText="We'll never share this email."
                />
                <Input 
                  label="At Risk Validation Input" 
                  placeholder="Triggered warning text..." 
                  error 
                  helperText="Please select a valid agronomic registry."
                />
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="text-base font-black uppercase tracking-wider text-white flex items-center gap-2">
                  <span>📝</span> Text Area & Dropdown Components
                </h3>
              </CardHeader>
              <CardBody className="space-y-4">
                <TextArea 
                  label="Soil Advisory Notes" 
                  placeholder="Type advisory instructions for fertilization loops..." 
                  rows={3}
                />
                <Dropdown 
                  label="Active Theme Selector"
                  options={dropdownOptions}
                  value={dropdownVal}
                  onChange={setDropdownVal}
                />
              </CardBody>
            </Card>
          </div>

          {/* DATA & CHARTS DEMO */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card className="!p-0 overflow-hidden">
                <div className="p-5 border-b border-slate-800">
                  <h3 className="text-base font-black uppercase tracking-wider text-white flex items-center gap-2">
                    <span>📊</span> {labels.catData}
                  </h3>
                </div>
                <Table 
                  columns={tableColumns} 
                  data={tableData} 
                  onRowClick={(row) => setSelectedFarmer(row)}
                />
              </Card>
            </div>

            <Card className="flex flex-col justify-between">
              <CardHeader className="mb-0 pb-2">
                <h3 className="text-base font-black uppercase tracking-wider text-white flex items-center gap-2">
                  <span>📈</span> Interactive Chart
                </h3>
              </CardHeader>
              <CardBody className="flex-1 py-4">
                <Chart 
                  title="Crop Output Metrics" 
                  data={chartData} 
                  color="var(--primary-color)" 
                />
              </CardBody>
            </Card>
          </div>

          {/* BADGES & ALERTS DEMO */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <h3 className="text-base font-black uppercase tracking-wider text-white flex items-center gap-2">
                  <span>🏷️</span> {labels.catBadges}
                </h3>
              </CardHeader>
              <CardBody className="space-y-3.5">
                <div className="flex flex-wrap gap-2.5">
                  <Badge variant="primary">Primary Tag</Badge>
                  <Badge variant="success">Completed</Badge>
                  <Badge variant="warning">At Risk</Badge>
                  <Badge variant="error">Critical</Badge>
                  <Badge variant="info">In Review</Badge>
                  <Badge variant="muted">Inactive</Badge>
                </div>
                <p className="text-xs text-slate-400 font-medium">
                  Badges use precise, theme-appropriate text colors paired with dynamic translucent backgrounds to ensure optimal contrast and sleek readability.
                </p>
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="text-base font-black uppercase tracking-wider text-white flex items-center gap-2">
                  <span>💬</span> Tooltips & Page Segments
                </h3>
              </CardHeader>
              <CardBody className="space-y-5">
                <div className="flex gap-4 items-center">
                  <span className="text-xs font-bold text-slate-400">Hover Triggers:</span>
                  <Tooltip content="Yield forecast validated by AI">
                    <button className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-white font-bold cursor-pointer">
                      Forecast Tooltip
                    </button>
                  </Tooltip>
                  <Tooltip content="Requires authentication to unlock">
                    <button className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-white font-bold cursor-pointer flex items-center gap-1.5">
                      Secure Node <HelpIcon className="h-3.5 w-3.5 text-pink-400" />
                    </button>
                  </Tooltip>
                </div>
                <div className="pt-2">
                  <Pagination 
                    currentPage={currentPage} 
                    totalPages={5} 
                    onPageChange={setCurrentPage} 
                  />
                </div>
              </CardBody>
            </Card>
          </div>

        </div>
      )}

      {activeTab === 'form-demo' && (
        <div className="space-y-6 max-w-3xl mx-auto animate-fade-in">
          {/* Header section */}
          <div className="text-center space-y-2 mb-4">
            <span className="inline-flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
              <Check className="h-3 w-3" /> Fully Validated Sandbox
            </span>
            <h3 className="text-xl font-black text-white">Advisory Query Submission Portal</h3>
            <p className="text-xs text-slate-400 font-medium">Experience dynamic client-side constraints, immediate keyboard responses, and tactile loading states.</p>
          </div>

          <form onSubmit={handleFormSubmit} className="space-y-6">
            <Card className="space-y-6">
              <CardHeader className="flex flex-row justify-between items-center pb-2">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">Section A: Farmer Identification</h4>
                <Badge variant={isNameValid && isPhoneValid ? "success" : "warning"}>
                  {isNameValid && isPhoneValid ? "Section Valid" : "Needs Attention"}
                </Badge>
              </CardHeader>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Farmer Name Input with Live feedback */}
                <Input
                  label="Registered Farmer Name"
                  placeholder="e.g., Sunil Gunawardene"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  onBlur={() => handleFieldBlur('name')}
                  iconLeft={<User className="h-4 w-4" />}
                  error={formTouched.name && !isNameValid}
                  helperText={
                    formTouched.name && !isNameValid 
                      ? "Name must be at least 3 characters long." 
                      : "Provide your government registered or recognized local agrarian name."
                  }
                  required
                />

                {/* Mobile contact with strict Sri Lankan Validation (07xxxxxxxx) */}
                <Input
                  label="Contact Mobile Number"
                  placeholder="e.g., 0771234567"
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                  onBlur={() => handleFieldBlur('phone')}
                  iconLeft={<MessageSquare className="h-4 w-4" />}
                  error={formTouched.phone && !isPhoneValid}
                  helperText={
                    formTouched.phone && !isPhoneValid 
                      ? "Must be a valid 10-digit Sri Lankan mobile number starting with 07." 
                      : formPhone && isPhoneValid 
                        ? "✓ Valid contact payload format." 
                        : "Required for SMS advisory dispatch notifications."
                  }
                  required
                />
              </div>
            </Card>

            <Card className="space-y-6">
              <CardHeader className="flex flex-row justify-between items-center pb-2">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">Section B: Agronomic Soil Analysis</h4>
                <Badge variant={isPHValid ? "success" : "warning"}>
                  {isPHValid ? "Analysis Valid" : "Needs Scale (0-14)"}
                </Badge>
              </CardHeader>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Soil pH level with live interactive diagnosis feedback */}
                <Input
                  label="Measured Soil pH"
                  placeholder="e.g., 6.5"
                  value={formPH}
                  onChange={(e) => setFormPH(e.target.value)}
                  onBlur={() => handleFieldBlur('ph')}
                  error={formTouched.ph && !isPHValid}
                  helperText={getPHStatus().text}
                  className={getPHStatus().color}
                  required
                />

                {/* Crop Type Select Dropdown */}
                <Dropdown
                  label="Target Season Crop Type"
                  options={[
                    { value: 'paddy', label: 'Paddy Rice (වී වගාව)', icon: Sparkles },
                    { value: 'tea', label: 'Ceylon Tea (තේ)', icon: Sliders },
                    { value: 'coconut', label: 'Coconut Palm (පොල්)', icon: Layers },
                    { value: 'vegetable', label: 'Upcountry Vegetables (එළවළු)', icon: Compass }
                  ]}
                  value={formCrop}
                  onChange={setFormCrop}
                />
              </div>

              {/* Notes with length requirements */}
              <TextArea
                label="Agronomic Advisory Remarks"
                placeholder="Describe any soil leaf-yellowing, pest symptoms, or recent rainfall trends in detail..."
                value={formNotes}
                onChange={(e) => setFormNotes(e.target.value)}
                onBlur={() => handleFieldBlur('notes')}
                error={formTouched.notes && !isNotesValid}
                helperText={
                  formTouched.notes && !isNotesValid
                    ? `Minimum 10 characters required. Current: ${formNotes.trim().length}/10`
                    : "Include diagnostic visual patterns for faster expert response."
                }
                required
              />
            </Card>

            {/* Terms and submission footer */}
            <Card className="space-y-4">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="form-terms"
                  checked={formTerms}
                  onChange={(e) => {
                    setFormTerms(e.target.checked);
                    handleFieldBlur('terms');
                  }}
                  label={
                    <span className="text-xs font-semibold leading-relaxed text-slate-300">
                      I authorize the national agriculture dispatch division to analyze this crop profile and store records offline securely under standard data guidelines.
                    </span>
                  }
                />
              </div>
              {formTouched.terms && !formTerms && (
                <p className="text-[11px] text-rose-400 font-medium pl-8">
                  You must authorize data storage policy to proceed.
                </p>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-800/60">
                <div className="text-left">
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Form Status Check</p>
                  <p className="text-[11px] font-semibold text-slate-500">
                    {isFormValid ? "✓ Ready to securely transmit payload." : "⚠️ Fill out all mandatory fields correctly."}
                  </p>
                </div>
                
                <div className="flex gap-3 w-full sm:w-auto">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => {
                      setFormName('');
                      setFormPhone('');
                      setFormPH('7.0');
                      setFormNotes('');
                      setFormTerms(false);
                      setFormTouched({});
                      setFormSubmittedSuccessfully(false);
                    }}
                    className="w-full sm:w-auto"
                  >
                    Reset Form
                  </Button>
                  
                  <Button
                    type="submit"
                    variant="primary"
                    loading={isFormSubmitting}
                    disabled={!isFormValid || isFormSubmitting}
                    className="w-full sm:w-auto"
                  >
                    {isFormSubmitting ? "Transmitting..." : "Submit Inquiry"}
                  </Button>
                </div>
              </div>
            </Card>
          </form>

          {/* Submitted notification banner */}
          {formSubmittedSuccessfully && (
            <div className="animate-bounce">
              <Alert type="success" title="Inquiry Uploaded Successfully" onClose={() => setFormSubmittedSuccessfully(false)}>
                <div className="space-y-2">
                  <p>Advisory Ticket successfully generated in state storage!</p>
                  <div className="bg-slate-950/50 rounded-xl p-3 border border-white/5 space-y-1 text-xs font-mono">
                    <div><span className="text-slate-500">Ticket Ref:</span> <span className="text-emerald-400 font-bold">#SRN-{Math.floor(1000 + Math.random() * 9000)}</span></div>
                    <div><span className="text-slate-500">Dispatch Target:</span> <span className="text-white">{formCrop.toUpperCase()} Advisor</span></div>
                    <div><span className="text-slate-500">Status:</span> <span className="text-white">Assigned & Queued</span></div>
                  </div>
                </div>
              </Alert>
            </div>
          )}
        </div>
      )}

      {activeTab === 'feedback' && (
        <Card className="space-y-6">
          <CardHeader>
            <h3 className="text-base font-black uppercase tracking-wider text-white flex items-center gap-2">
              <span>🔔</span> {labels.catAlerts}
            </h3>
          </CardHeader>
          <CardBody className="space-y-4">
            <Alert type="success" title="Compost Allocation Approved" onClose={() => {}}>
              Your organic subsidy application for Yala season compost bags has been finalized. Print your receipt from the profile menu.
            </Alert>
            <Alert type="warning" title="Weather Alert: Impending Heavy Rain">
              Rainfall exceeding 50mm is forecasted for the Anuradhapura district over the next 36 hours. Please clear crop gutters.
            </Alert>
            <Alert type="error" title="Pest Threat: High Thrips Densities Detected">
              Local monitors report widespread Thrips infestation in paddy blocks. Contact the agrarian officer immediately for Neem seed allocation.
            </Alert>
            <Alert type="info" title="System Notice: Platform Sync Completed">
              Offline records and pesticide log inputs have been securely backed up with the national agrarian ledger.
            </Alert>
          </CardBody>
        </Card>
      )}

      {/* 5. OVERLAYS (DIALOGS & DRAWERS) */}
      <Dialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        title="Cinematic Modal Window"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setIsDialogOpen(false)}>
              Confirm Choice
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <p>
            This modal features a gorgeous, dark-blurred backdrop overlay. It centers seamlessly, enters with an organic scaling transition, and closes immediately when escape is pressed or on background clicks.
          </p>
          <Alert type="info">
            Notice how the dialog shares the identical round corner radius, deep shadows, and typeface hierarchy as the cards.
          </Alert>
        </div>
      </Dialog>

      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title="Agronomic Settings Drawer"
      >
        <div className="space-y-5">
          <p className="text-xs text-slate-400 leading-relaxed">
            Slideout drawers are optimized for mobile setting views, quick sidebars, or configuration dashboards.
          </p>
          
          <div className="space-y-4">
            <Dropdown
              label="Selected Theme Accent"
              options={dropdownOptions}
              value={dropdownVal}
              onChange={setDropdownVal}
            />
            <Toggle checked={toggleVal} onChange={setToggleVal} label="Enable Auto-Advisory" />
            <Checkbox checked={checkboxVal} onChange={(e) => setCheckboxVal(e.target.checked)} label="Offline Synchronization" />
          </div>

          <div className="pt-6 border-t border-slate-800 flex gap-2">
            <Button variant="primary" className="w-full" onClick={() => setIsDrawerOpen(false)}>
              Save Settings
            </Button>
          </div>
        </div>
      </Drawer>

      <Dialog
        isOpen={selectedFarmer !== null}
        onClose={() => setSelectedFarmer(null)}
        title="Farmer Registry Card"
        footer={
          <Button variant="primary" onClick={() => setSelectedFarmer(null)}>
            Dismiss
          </Button>
        }
      >
        {selectedFarmer && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 bg-slate-900/60 rounded-xl border border-white/5">
              <span className="text-3xl">👨‍🌾</span>
              <div>
                <h4 className="text-sm font-black text-white">{selectedFarmer.name}</h4>
                <p className="text-xs text-slate-400">{selectedFarmer.role} • Registered ID: {selectedFarmer.id}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-2.5 bg-slate-950/40 rounded-xl border border-white/5">
                <span className="text-slate-500 block font-bold uppercase text-[9px] tracking-wider">District Location</span>
                <span className="text-slate-200 font-semibold">{selectedFarmer.district}</span>
              </div>
              <div className="p-2.5 bg-slate-950/40 rounded-xl border border-white/5">
                <span className="text-slate-500 block font-bold uppercase text-[9px] tracking-wider">Crop Allocation</span>
                <span className="text-slate-200 font-semibold">{selectedFarmer.crop}</span>
              </div>
              <div className="p-2.5 bg-slate-950/40 rounded-xl border border-white/5">
                <span className="text-slate-500 block font-bold uppercase text-[9px] tracking-wider">Cultivation Land</span>
                <span className="text-slate-200 font-mono font-bold">{selectedFarmer.acres} Acres</span>
              </div>
              <div className="p-2.5 bg-slate-950/40 rounded-xl border border-white/5">
                <span className="text-slate-500 block font-bold uppercase text-[9px] tracking-wider">Status Protocol</span>
                <span className="text-emerald-400 font-bold">ACTIVE SIGNED</span>
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
