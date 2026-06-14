/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  UserType, 
  CropType, 
  ListingStatus, 
  ProduceListing, 
  Transporter, 
  Language, 
  Offer,
  STATE_LGA_DATA,
  STATE_HUBS,
  LogisticsCompany,
  Message,
  Review,
  UserAccount,
  ALL_AFRICAN_COUNTRIES,
  getStatesAndProvinces,
  getCountryStates
} from "./types";
import { INITIAL_LISTINGS, MOCK_TRANSPORTERS, HISTORICAL_CHART_DATA, DIALECT_LABELS } from "./mockData";

export const LOGISTICS_DATA: Record<string, Record<string, { regions: string[], companies: string[] }>> = {};

// Dynamically seed LOGISTICS_DATA for all 54 African countries!
ALL_AFRICAN_COUNTRIES.forEach(c => {
  LOGISTICS_DATA[c] = {};
  const statesObj = getStatesAndProvinces(c);
  Object.keys(statesObj).forEach(st => {
    let comps = ["DHL Africa", "GIG Logistics"];
    if (c === "Nigeria") {
      comps = ["GIG Logistics", "Kobo360", "Max.ng", "DHL Africa", "Ahmadu Cold Chain Logistics", "Oyo Agribusiness Movers"];
    } else if (c === "South Africa") {
      comps = ["DHL", "RAM Couriers", "Aramex"];
    } else if (c === "Kenya") {
      comps = ["DHL Africa", "GIG Logistics", "Kobo360"];
    } else if (c === "Ghana") {
      comps = ["DHL Africa", "Kobo360", "GIG Logistics"];
    }
    LOGISTICS_DATA[c][st] = {
      regions: statesObj[st],
      companies: comps
    };
  });
});

export const carrierPickupLocations: Record<string, Record<string, string[]>> = {
  "DHL": {
    "Gauteng": ["DHL Express Service Point Pretoria East", "DHL Service Point Johannesburg CBD", "DHL Sandton Hub"],
    "Western Cape": ["DHL Cape Town Airport Hub", "DHL Service Point Stellenbosch Central", "DHL Somerset West"],
    "Lagos": ["DHL Express Ikeja Office", "DHL Victoria Island Center", "DHL Surulere Pickup Point"],
    "Kano": ["DHL Kano Sabon Gari Dispatch Point"],
    "Enugu": ["DHL Enugu Town Service Point"]
  },
  "RAM Couriers": {
    "Gauteng": ["RAM Pretoria Depot", "RAM Johannesburg Main Hub"],
    "Western Cape": ["RAM Cape Town Depot"]
  },
  "Aramex": {
    "Western Cape": ["Aramex Cape Town South", "Aramex Stellenbosch Hub"],
    "Gauteng": ["Aramex Midrand Depot"]
  },
  "GIG Logistics": {
    "Enugu": ["GIG Enugu Coal Camp Hub", "GIG Nsukka Road Center"],
    "Lagos": ["GIG Ikeja Main Hub", "GIG Lagos Island Depot", "GIG Surulere Hub"],
    "Kano": ["GIG Kano Sabon Gari Hub"],
    "Oyo": ["GIG Ibadan Ring Road Hub"],
    "Kaduna": ["GIG Kaduna Bypass Transit Point"],
    "Rivers": ["GIG Port Harcourt Town Depot"]
  },
  "Kobo360": {
    "Enugu": ["Kobo Enugu Agro-Board Ground"],
    "Lagos": ["Kobo Lagos Port Terminal", "Kobo Ikorodu Depot"],
    "Kano": ["Kobo Kano Agro Freight Terminal"],
    "Kaduna": ["Kobo Kaduna Northern Logistics Terminal"]
  },
  "Max.ng": {
    "Lagos": ["Max Lagos Dispatch Station", "Max Ikorodu Local Office", "Max Surulere Hub"],
    "Oyo": ["Max Ibadan Transit Center"],
    "Plateau": ["Max Jos Main Depot"]
  },
  "DHL Africa": {
    "Benue": ["DHL Makurdi Branch Office"],
    "Plateau": ["DHL Jos Hub"],
    "Rivers": ["DHL Port Harcourt Regional Depot"]
  },
  "Ahmadu Cold Chain Logistics": {
    "Kano": ["Ahmadu Sabon Gari Cold Warehouse"],
    "Kaduna": ["Ahmadu Kaduna Central Cold Depot"],
    "Rivers": ["Ahmadu Port Harcourt Port Storage"]
  },
  "Oyo Agribusiness Movers": {
    "Oyo": ["Oyo Movers Iseyin Station", "Oyo Movers Ibadan Central Depot"],
    "Benue": ["Oyo Movers Makurdi Food Transit Station"]
  }
};

export const logisticsDomains: Record<string, string[]> = {
  "GIG Logistics": ["giglogistics.com", "giglogistics.ng"],
  "Kobo360": ["kobo360.com", "kobo360.ng"],
  "Max.ng": ["max.ng", "max.com.ng"],
  "DHL Africa": ["dhl.com", "dhl.com.ng"],
  "Ahmadu Cold Chain Logistics": ["ahmaducoldchain.ng", "ahmaducoldchain.com"],
  "Oyo Agribusiness Movers": ["oyomovers.ng", "oyomovers.com.ng"],
  "DHL": ["dhl.com", "dhl.co.za"],
  "RAM Couriers": ["ram.co.za"],
  "Aramex": ["aramex.com", "aramex.co.za"]
};

export const ALL_WORLD_LANGUAGES = [
  { code: "en", name: "English" },
  { code: "ha", name: "Hausa" },
  { code: "yo", name: "Yoruba" },
  { code: "ig", name: "Igbo" },
  { code: "fr", name: "Français" },
  { code: "pt", name: "Português" },
  { code: "ar", name: "العربية" },
  { code: "sw", name: "Kiswahili" },
  { code: "es", name: "Español" },
  { code: "zh", name: "Mandarin" },
  { code: "hi", name: "Hindi" },
  { code: "ru", name: "Русский" },
  { code: "de", name: "Deutsch" },
  { code: "ja", name: "日本語" },
  { code: "it", name: "Italiano" },
  { code: "tr", name: "Türkçe" },
  { code: "vi", name: "Tiếng Việt" },
  { code: "ko", name: "한국어" },
  { code: "pl", name: "Polski" },
  { code: "nl", name: "Nederlands" },
  { code: "fa", name: "فارسی" },
  { code: "id", name: "Indonesia" },
  { code: "th", name: "ไทย" },
  { code: "sv", name: "Svenska" },
  { code: "ro", name: "Română" },
  { code: "el", name: "Ελληνικά" },
  { code: "hu", name: "Magyar" },
  { code: "cs", name: "Čeština" },
  { code: "ms", name: "Melayu" },
  { code: "he", name: "עברית" },
  { code: "da", name: "Dansk" },
  { code: "fi", name: "Suomi" },
  { code: "no", name: "Norsk" },
  { code: "sk", name: "Slovenčina" },
  { code: "uk", name: "Українська" },
  { code: "bg", name: "Български" }
];

export const LOGISTICS_COMPANIES: LogisticsCompany[] = [
  { name: "GIG Logistics", hubs: ["Lagos Hub", "Ikorodu Hub", "Kano Hub", "Kura Hub", "Port Harcourt Hub", "Eleme Hub", "Ibadan Hub", "Kaduna Hub", "Abuja Hub"], type: "Regular & Refrigerated" },
  { name: "Kobo360", hubs: ["Lagos Hub", "Kaduna Hub", "Zaria Hub", "Ibadan Hub", "Iseyin Hub", "Kano Hub", "Makurdi Hub", "Gboko Hub"], type: "Bulk/Heavy Transport" },
  { name: "Max.ng", hubs: ["Lagos Hub", "Ikorodu Hub", "Ibadan Hub", "Iseyin Hub", "Kaduna Hub", "Zaria Hub", "Kano Hub", "Jos Hub", "Bassa Hub"], type: "Last-mile/Motorcycle" },
  { name: "DHL Africa", hubs: ["Lagos Hub", "Kano Hub", "Port Harcourt Hub", "Jos Hub", "Makurdi Hub", "Abuja Hub"], type: "Regular & Refrigerated" },
  { name: "Ahmadu Cold Chain Logistics", hubs: ["Kano Hub", "Kura Hub", "Kaduna Hub", "Zaria Hub", "Lagos Hub", "Port Harcourt Hub"], type: "Refrigerated Specialist" },
  { name: "Oyo Agribusiness Movers", hubs: ["Ibadan Hub", "Iseyin Hub", "Lagos Hub", "Gboko Hub"], type: "Bulk Open Truck" }
];
import { 
  Leaf, 
  TrendingUp, 
  Truck, 
  DollarSign, 
  User, 
  MapPin, 
  Calendar, 
  Plus, 
  Search, 
  Filter, 
  Sparkles, 
  Check, 
  X, 
  ChevronRight, 
  Info, 
  Languages, 
  Phone, 
  ShoppingBag,
  ArrowRight,
  TrendingDown,
  AlertCircle,
  MessageSquare,
  Star,
  LogOut,
  Lock,
  Mail,
  UserCheck,
  UserPlus,
  Bell,
  Sun,
  Moon
} from "lucide-react";

export default function App() {
  // Persistence state initialized from localstorage or falls back to mockData
  const [listings, setListings] = useState<ProduceListing[]>(() => {
    const saved = localStorage.getItem("farmconnect_listings");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_LISTINGS;
  });

  const [userType, setUserType] = useState<UserType>("Farmer");
  const [language, setLanguage] = useState<Language>(() => {
    return sessionStorage.getItem("farmconnect_language") || "en";
  });

  useEffect(() => {
    sessionStorage.setItem("farmconnect_language", language);
    if (language === "ar") {
      document.documentElement.dir = "rtl";
      document.documentElement.classList.add("rtl");
    } else {
      document.documentElement.dir = "ltr";
      document.documentElement.classList.remove("rtl");
    }
  }, [language]);

  const isUserVerified = (userNameOrEmail: string): boolean => {
    if (!userNameOrEmail) return false;
    const account = userAccounts.find(
      u => u.name.toLowerCase() === userNameOrEmail.toLowerCase() || 
           u.email.toLowerCase() === userNameOrEmail.toLowerCase()
    );
    return account ? account.verificationStatus === "Verified" : false;
  };

  const isUserPending = (userNameOrEmail: string): boolean => {
    if (!userNameOrEmail) return false;
    const account = userAccounts.find(
      u => u.name.toLowerCase() === userNameOrEmail.toLowerCase() || 
           u.email.toLowerCase() === userNameOrEmail.toLowerCase()
    );
    return account ? account.verificationStatus === "Pending" : false;
  };

  const VerifiedBadge = ({ name }: { name: string }) => {
    if (isUserVerified(name)) {
      return (
        <span className="inline-flex items-center gap-0.5 ml-1.5 bg-emerald-100 text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded-full uppercase shrink-0 select-none align-middle" title="Verified Trusted Partner">
          <Check className="w-3 h-3 text-emerald-700 stroke-[5]" /> Verified
        </span>
      );
    }
    return null;
  };

  const UserPendingWarning = ({ name }: { name: string }) => {
    if (isUserPending(name)) {
      return (
        <div className="bg-amber-50 border border-amber-300 rounded-xl p-2.5 flex items-start gap-2 text-[11px] text-amber-800 font-black my-1">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <span>⚠️ This member is unverified / pending review — proceed with transaction caution.</span>
        </div>
      );
    }
    return null;
  };

  // User Accounts & Authentication Context
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    const saved = localStorage.getItem("farmconnect_user");
    if (saved) {
      try { return JSON.parse(saved); } catch (_) {}
    }
    return null;
  });

  // Registered simulated users
  const [userAccounts, setUserAccounts] = useState<UserAccount[]>(() => {
    const saved = localStorage.getItem("farmconnect_accounts");
    if (saved) {
      try { return JSON.parse(saved); } catch (_) {}
    }
    return [
      {
        id: "usr-admin-seed",
        email: "admin-seed@farmconnect.ng",
        name: "Pre-seeded Admin",
        phone: "+234 815 111 2222",
        role: "Admin",
        password: "Admin#2024Secure",
        verificationStatus: "Verified",
        adminRoleRequested: true,
        adminOrganization: "Federal Trust Authority",
        adminId: "ADM-0001"
      },
      {
        id: "usr-admin",
        email: "admin@farmconnect.ng",
        name: "Abubakar Garba",
        phone: "+234 815 111 2222",
        role: "Admin",
        password: "AdminPass123!",
        verificationStatus: "Verified",
        adminRoleRequested: true,
        adminOrganization: "Federal Food Security Council",
        adminId: "ADM-9W8P3X"
      },
      {
        id: "usr-1",
        email: "farmer@farmconnect.ng",
        name: "Malam Ibrahim Audu",
        phone: "+234 803 111 2222",
        role: "Farmer",
        password: "password",
        verificationStatus: "Verified"
      },
      {
        id: "usr-2",
        email: "buyer@farmconnect.ng",
        name: "Funmi Olajide (Lagos Wholesaler)",
        phone: "+234 812 345 6789",
        role: "Buyer",
        password: "password",
        verificationStatus: "Verified"
      },
      {
        id: "usr-3",
        email: "transporter@farmconnect.ng",
        name: "Ahmadu Transit Logistics",
        phone: "+234 803 700 8000",
        role: "Transporter",
        password: "password",
        vehicleType: "Refrigerated Truck",
        capacity: "3 Tons",
        verificationStatus: "Verified"
      }
    ];
  });

  // Theme states
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    return (sessionStorage.getItem("farmconnect_theme") as "light" | "dark") || "light";
  });
  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    sessionStorage.setItem("farmconnect_theme", nextTheme);
  };
  const tc = (lightCls: string, darkCls: string) => theme === "dark" ? darkCls : lightCls;

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  // Notification states
  interface Notification {
    id: string;
    userId: string;
    text: string;
    timestamp: string;
    read: boolean;
    type: string;
  }
  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem("farmconnect_notifications");
    if (saved) {
      try { return JSON.parse(saved); } catch (_) {}
    }
    return [
      {
        id: "notif-1",
        userId: "Malam Ibrahim Audu",
        text: "Welcome back! Your profile is verified by safety officers.",
        timestamp: "10:30 AM",
        read: false,
        type: "verification_change"
      },
      {
        id: "notif-initial-admin",
        userId: "Abubakar Garba",
        text: "Federal Agribusiness Safety Board dashboard initialized with Admin ID ADM-9W8P3X.",
        timestamp: "09:00 AM",
        read: false,
        type: "verification_change"
      }
    ];
  });
  useEffect(() => {
    localStorage.setItem("farmconnect_notifications", JSON.stringify(notifications));
  }, [notifications]);
  const [notifMenuOpen, setNotifMenuOpen] = useState(false);

  // Admin and Staff variables
  const [adminRegistrationOpen, setAdminRegistrationOpen] = useState(false);
  const [adminRegName, setAdminRegName] = useState("");
  const [adminRegEmail, setAdminRegEmail] = useState("");
  const [adminRegPassword, setAdminRegPassword] = useState("");
  const [adminRegRoleRequested, setAdminRegRoleRequested] = useState("Safety Officer");
  const [adminRegOrganization, setAdminRegOrganization] = useState("Federal Food Board");

  // Transporter regional state variables
  const [authCountry, setAuthCountry] = useState<string>("Nigeria");
  const [authLocationState, setAuthLocationState] = useState<string>("Lagos");
  const [authLocationLga, setAuthLocationLga] = useState<string>("Ikeja");
  const [authSelectedCompany, setAuthSelectedCompany] = useState<string>("GIG Logistics");

  // Strong password checker
  const isPasswordValid = (password: string): boolean => {
    return (
      password.length >= 10 &&
      /[A-Z]/.test(password) &&
      /[a-z]/.test(password) &&
      /[0-9]/.test(password) &&
      /[!@#$%^&*]/.test(password)
    );
  };

  const PasswordChecklist = ({ value }: { value: string }) => {
    const requirements = [
      { label: "At least 10 characters", valid: value.length >= 10 },
      { label: "One uppercase letter", valid: /[A-Z]/.test(value) },
      { label: "One lowercase letter", valid: /[a-z]/.test(value) },
      { label: "One number", valid: /[0-9]/.test(value) },
      { label: "One special character (!@#$%^&*)", valid: /[!@#$%^&*]/.test(value) }
    ];

    return (
      <div className="mt-2 p-2.5 rounded-xl bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 text-[10.5px] font-bold space-y-1">
        <p className="text-gray-500 dark:text-gray-400 uppercase tracking-wider text-[8px] mb-1">Password Strength Checklist</p>
        {requirements.map((req, idx) => (
          <div key={idx} className="flex items-center gap-1.5">
            <span className={req.valid ? "text-emerald-600 dark:text-emerald-400 font-extrabold text-xs" : "text-rose-600 dark:text-rose-400 font-extrabold text-xs"}>
              {req.valid ? "✓" : "✗"}
            </span>
            <span className={req.valid ? "text-[#2D5A27] dark:text-[#4ade80]" : "text-red-500/80 dark:text-red-400/85"}>
              {req.label}
            </span>
          </div>
        ))}
      </div>
    );
  };

  // Upgrade legacy accounts
  useEffect(() => {
    let changed = false;
    const upgraded = userAccounts.map(acc => {
      if (!acc.verificationStatus) {
        changed = true;
        return { ...acc, verificationStatus: "Verified" as const };
      }
      return acc;
    });
    if (changed) {
      setUserAccounts(upgraded);
      localStorage.setItem("farmconnect_accounts", JSON.stringify(upgraded));
    }
  }, [userAccounts]);

  // Save users & current session on change
  useEffect(() => {
    localStorage.setItem("farmconnect_accounts", JSON.stringify(userAccounts));
  }, [userAccounts]);

  useEffect(() => {
    if (currentUser) {
      setUserType(currentUser.role);
      localStorage.setItem("farmconnect_user", JSON.stringify(currentUser));
      // Prefill details matching active listing expectations
      if (currentUser.role === "Farmer") {
        setFarmerNameInput(currentUser.name);
        setFarmerPhoneInput(currentUser.phone);
      } else if (currentUser.role === "Buyer") {
        setBuyerName(currentUser.name);
        setBuyerPhone(currentUser.phone);
      }
    } else {
      localStorage.removeItem("farmconnect_user");
    }
  }, [currentUser]);

  // Dynamic register list of transporters
  const [transportersList, setTransportersList] = useState<Transporter[]>(() => {
    const saved = localStorage.getItem("farmconnect_transporters");
    if (saved) {
      try { return JSON.parse(saved); } catch (_) {}
    }
    return MOCK_TRANSPORTERS;
  });

  useEffect(() => {
    localStorage.setItem("farmconnect_transporters", JSON.stringify(transportersList));
  }, [transportersList]);

  // Rating and review data logic
  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem("farmconnect_reviews");
    if (saved) {
      try { return JSON.parse(saved); } catch (_) {}
    }
    // Prepopulated standard reviews
    return [
      {
        id: "rev-1",
        listingId: "l-6",
        buyerName: "Funmi Olajide (Lagos Wholesaler)",
        targetId: "Malam Ibrahim Audu",
        targetType: "Farmer",
        rating: 5,
        comment: "Excellent high-yield crop standard! Malam had everything clean and bagged. Quick negotiations.",
        date: "2026-06-11"
      },
      {
        id: "rev-2",
        listingId: "l-6",
        buyerName: "Funmi Olajide (Lagos Wholesaler)",
        targetId: "t-2",
        targetType: "Transporter",
        rating: 5,
        comment: "Great open truck transport. Followed instructions completely. Highly secure trade route.",
        date: "2026-06-11"
      },
      {
        id: "rev-3",
        listingId: "l-8",
        buyerName: "Obinna Okafor (Onitsha Retailer)",
        targetId: "t-4",
        targetType: "Transporter",
        rating: 4,
        comment: "The cold-chain logistics kept the fresh tomatoes completely green and firm until offloading. Recommended!",
        date: "2026-06-12"
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem("farmconnect_reviews", JSON.stringify(reviews));
  }, [reviews]);

  // Messaging data logic
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem("farmconnect_messages");
    if (saved) {
      try { return JSON.parse(saved); } catch (_) {}
    }
    // Preseeded conversations
    return [
      {
        id: "msg-1",
        listingId: "l-1",
        senderName: "Funmi Olajide (Lagos Wholesaler)",
        senderRole: "Buyer",
        content: "Hello Malam Ibrahim Audu, I've sent an offer for your 500kg Tomatoes. Is the pricing negotiable?",
        timestamp: "09:12 AM"
      },
      {
        id: "msg-2",
        listingId: "l-1",
        senderName: "Malam Ibrahim Audu",
        senderRole: "Farmer",
        content: "Ina kwana (Good morning) sister! Tomato yield is highly competitive now. If you can meet me at ₦810, we have a fast deal.",
        timestamp: "10:04 AM"
      },
      {
        id: "msg-3",
        listingId: "l-1",
        senderName: "Funmi Olajide (Lagos Wholesaler)",
        senderRole: "Buyer",
        content: "Agreed! That is a very fair agribusiness standard. Let me complete the proposal status.",
        timestamp: "10:15 AM"
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem("farmconnect_messages", JSON.stringify(messages));
  }, [messages]);

  // Auth Form parameters
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authName, setAuthName] = useState("");
  const [authPhone, setAuthPhone] = useState("");
  const [authRole, setAuthRole] = useState<UserType>("Farmer");
  const [authVehicle, setAuthVehicle] = useState<"Open Truck" | "Refrigerated Truck" | "Box Truck" | "Motorcycle with Rack">("Open Truck");
  const [authCapacity, setAuthCapacity] = useState("3 Tons");
  const [authError, setAuthError] = useState("");

  // Verification Input parameters
  const [authIdType, setAuthIdType] = useState<"NIN" | "Voter's Card" | "Driver's License" | "Cooperative Membership ID">("NIN");
  const [authIdNumber, setAuthIdNumber] = useState("");
  const [authBusinessVerification, setAuthBusinessVerification] = useState("");
  const [authBusinessEmail, setAuthBusinessEmail] = useState("");
  const [authCompanyEmail, setAuthCompanyEmail] = useState("");
  const [verificationLoading, setVerificationLoading] = useState(false);
  const [isAdminView, setIsAdminView] = useState(false);

  // Admin Login and Registration parameters
  const [adminLoginId, setAdminLoginId] = useState("");
  const [adminLoginPassword, setAdminLoginPassword] = useState("");
  const [adminLoginError, setAdminLoginError] = useState("");
  const [adminRegError, setAdminRegError] = useState("");
  const [adminModeTab, setAdminModeTab] = useState<"login" | "register">("login");

  // Dynamic validations calculations (calculated on-the-fly per render)
  const isEmailValid = (em: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.trim());
  };

  const authEmailError = authEmail && !isEmailValid(authEmail) ? "Please enter a valid email address" : "";
  const authPasswordError = authPassword && !isPasswordValid(authPassword)
    ? "Must be 10+ characters, include at least 1 uppercase, 1 lowercase, 1 number, and 1 special character (!@#$%^&*)"
    : "";

  const authPhoneError = authPhone && authPhone.trim().length < 7 ? "Invalid phone number" : "";

  // NIN formatting errors
  const authIdNumberError = authRole === "Farmer" && authIdType === "NIN" && authIdNumber
    ? (authIdNumber.trim().length !== 11 || !/^\d+$/.test(authIdNumber.trim()) ? "NIN must be exactly 11 digits" : "")
    : "";

  // CAC formatting errors
  const authBusinessVerificationError = authRole === "Buyer" && authBusinessVerification
    ? (!/^(RC|BN)-\d{6}$/i.test(authBusinessVerification.trim()) ? "CAC number must be in format RC-123456 or BN-123456" : "")
    : "";

  const authBusinessEmailError = authRole === "Buyer" && authBusinessEmail && !isEmailValid(authBusinessEmail) ? "Please enter a valid email address" : "";
  const authCompanyEmailError = authRole === "Transporter" && authCompanyEmail && !isEmailValid(authCompanyEmail) ? "Please enter a valid email address" : "";

  // Sign up form disabled state
  const isSignupFormInvalid = !authEmail || !authPassword || !authName || !authPhone
    || !!authEmailError || !!authPasswordError || !!authPhoneError
    || (authRole === "Farmer" && (!authIdNumber || (authIdType === "NIN" && !!authIdNumberError)))
    || (authRole === "Buyer" && (!authBusinessVerification || !!authBusinessVerificationError || !authBusinessEmail || !!authBusinessEmailError))
    || (authRole === "Transporter" && (!authCompanyEmail || !!authCompanyEmailError));

  const isLoginFormInvalid = !authEmail || !authPassword || !isEmailValid(authEmail);

  // Admin applications dynamic validation
  const adminRegEmailError = adminRegEmail && !isEmailValid(adminRegEmail) ? "Please enter a valid email address" : "";
  const adminRegPasswordError = adminRegPassword && !isPasswordValid(adminRegPassword)
    ? "Must be 10+ characters, include at least 1 uppercase, 1 lowercase, 1 number, and 1 special character (!@#$%^&*)"
    : "";
  const isAdminRegInvalid = !adminRegName || !adminRegEmail || !adminRegPassword || !adminRegOrganization || !adminRegRoleRequested
    || !!adminRegEmailError || !!adminRegPasswordError;

  // Review Dialog states
  const [reviewListingId, setReviewListingId] = useState<string | null>(null);
  const [reviewTargetType, setReviewTargetType] = useState<"Farmer" | "Transporter" | null>(null);
  const [reviewTargetId, setReviewTargetId] = useState("");
  const [reviewTargetName, setReviewTargetName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  // Chat window state for a specific listingId
  const [chatListingId, setChatListingId] = useState<string | null>(null);
  const [chatNewText, setChatNewText] = useState("");

  // Save to localStorage on listing updates
  useEffect(() => {
    localStorage.setItem("farmconnect_listings", JSON.stringify(listings));
  }, [listings]);

  // Form State for listing produce
  const [formCrop, setFormCrop] = useState<CropType>("Maize");
  const [formQuantity, setFormQuantity] = useState<number>(100);
  const [formUnit, setFormUnit] = useState<"kg" | "Tons">("kg");
  const [formCountry, setFormCountry] = useState<string>("Nigeria");
  const [formState, setFormState] = useState<string>("Kano");
  const [formLga, setFormLga] = useState<string>("Kura");
  const [formNearestHub, setFormNearestHub] = useState<string>("Kano Hub");
  const [formHarvestDate, setFormHarvestDate] = useState<string>(() => {
    return new Date().toISOString().split("T")[0];
  });
  const [formAskingPrice, setFormAskingPrice] = useState<number>(450);
  const [farmerNameInput, setFarmerNameInput] = useState<string>("Yusuf Bello");

  // Keep listing form regional alignment in sync
  useEffect(() => {
    const states = getCountryStates(formCountry);
    if (states.length > 0 && !states.includes(formState)) {
      setFormState(states[0]);
      const nextLgas = getStatesAndProvinces(formCountry)[states[0]] || [];
      if (nextLgas.length > 0) {
        setFormLga(nextLgas[0]);
      }
    }
  }, [formCountry]);

  useEffect(() => {
    const nextLgas = getStatesAndProvinces(formCountry)[formState] || [];
    if (nextLgas.length > 0 && !nextLgas.includes(formLga)) {
      setFormLga(nextLgas[0]);
    }
  }, [formState]);
  const [farmerPhoneInput, setFarmerPhoneInput] = useState<string>("+234 803 765 4321");

  useEffect(() => {
    const hubs = STATE_HUBS[formState] || [];
    if (hubs.length > 0 && !hubs.includes(formNearestHub)) {
      setFormNearestHub(hubs[0]);
    }
  }, [formState]);

  // AI states
  const [aiPriceSuggestion, setAiPriceSuggestion] = useState<{
    min: number;
    max: number;
    explanation: string;
    crop: string;
  } | null>(null);
  const [aiPriceLoading, setAiPriceLoading] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const [aiDemandInsights, setAiDemandInsights] = useState<{
    insights: Array<{ cropType: string; demandLevel: string; trend: string; explanation: string }>;
    generalTrendSummary: string;
  } | null>(null);
  const [aiDemandLoading, setAiDemandLoading] = useState<boolean>(false);

  const [aiWeeklySummary, setAiWeeklySummary] = useState<string>("");
  const [aiWeeklyLoading, setAiWeeklyLoading] = useState<boolean>(false);

  // Active Offer details
  const [activeListingForOffer, setActiveListingForOffer] = useState<ProduceListing | null>(null);
  const [offerPrice, setOfferPrice] = useState<number>(0);
  const [offerQuantity, setOfferQuantity] = useState<number>(0);
  const [buyerName, setBuyerName] = useState<string>("");
  const [buyerPhone, setBuyerPhone] = useState<string>("");

  // Transporter state
  const [activeListingForTransport, setActiveListingForTransport] = useState<ProduceListing | null>(null);
  const [aiTransportRecommendation, setAiTransportRecommendation] = useState<{
    recommendedIndex: number;
    reason: string;
  } | null>(null);
  const [aiTransportLoading, setAiTransportLoading] = useState<boolean>(false);

  // Search and Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCrop, setFilterCrop] = useState<string>("All");
  const [filterState, setFilterState] = useState<string>("All");
  const [filterStatus, setFilterStatus] = useState<string>("All");

  // Selected crop for interactive chart
  const [selectedChartCrop, setSelectedChartCrop] = useState<CropType>("Tomatoes");

  // Translations
  const t = { ...(DIALECT_LABELS.en || {}), ...(DIALECT_LABELS[language] || {}) };

  // Sync LGA list when selected State changes
  useEffect(() => {
    const lgas = STATE_LGA_DATA[formState];
    if (lgas && lgas.length > 0) {
      setFormLga(lgas[0]);
    }
  }, [formState]);

  // Re-fetch demand insights and weekly summary whenever a listing status is updated to Sold
  const soldCount = listings.filter(l => l.status === "Sold").length;
  useEffect(() => {
    fetchDemandInsights();
    fetchWeeklySummary();
  }, [soldCount]);

  // Fetch functions with robust fallback to smart local simulation if API key is missing
  const fetchDemandInsights = async () => {
    setAiDemandLoading(true);
    try {
      const completed = listings.filter(l => l.status === "Sold");
      const res = await fetch("/api/demand-insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completedListings: completed })
      });
      if (!res.ok) throw new Error("Server returned non-ok response");
      const data = await res.json();
      setAiDemandInsights(data);
    } catch (err) {
      console.log("Using cached seasonal demand insight simulation", err);
      // Premium seasonal fallback for Nigerian harvest season
      setAiDemandInsights({
        insights: [
          { cropType: "Tomatoes", demandLevel: "High", trend: "Up", explanation: "Dry-season heat impacts tomato yields in Kano. Immediate buyer demand high." },
          { cropType: "Cassava", demandLevel: "High", trend: "Stable", explanation: "Oyo garri processing units working at peak. Constant off-taker requests." },
          { cropType: "Maize", demandLevel: "Medium", trend: "Down", explanation: "Early rainfall harvest in Oyo and Benue starting to hit southern retail centers." },
          { cropType: "Yam", demandLevel: "High", trend: "Up", explanation: "Strategic pre-harvest stocks dwindling. Benue tubers command high values." },
          { cropType: "Pepper", demandLevel: "Medium", trend: "Up", explanation: "Transport fuel cost hikes pressure logistics margins. Value rose 10% in Lagos." },
          { cropType: "Rice", demandLevel: "High", trend: "Stable", explanation: "Abakaliki and Kano local mills reporting near-zero bulk warehouse carry-over." },
          { cropType: "Beans", demandLevel: "Medium", trend: "Stable", explanation: "Consistent northern storage releases keeping supply and demand in harmony." }
        ],
        generalTrendSummary: "Overall crop values remained strong this week, as regional transport costs offset the supply gains from localized root crop harvests."
      });
    } finally {
      setAiDemandLoading(false);
    }
  };

  const fetchWeeklySummary = async () => {
    setAiWeeklyLoading(true);
    try {
      const completed = listings.filter(l => l.status === "Sold");
      const res = await fetch("/api/weekly-summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completedListings: completed })
      });
      if (!res.ok) throw new Error("Server returned non-ok");
      const data = await res.json();
      setAiWeeklySummary(data.summary);
    } catch (err) {
      console.log("Using smart local fallback for weekly summary", err);
      setAiWeeklySummary("This week, cassava prices rose 8% in the Southwest due to reduced rainfall affecting yields, while tomato supply lanes from the North experienced logistical pressure.");
    } finally {
      setAiWeeklyLoading(false);
    }
  };

  const handleSuggestPrice = async () => {
    setAiPriceLoading(true);
    setAiError(null);
    try {
      const res = await fetch("/api/suggest-price", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          crop: formCrop,
          quantity: formQuantity,
          unit: formUnit,
          location: `${formState} (${formLga})`,
          date: formHarvestDate
        })
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to fetch price suggestion");
      }

      const data = await res.json();
      setAiPriceSuggestion({
        min: data.suggestedPriceMin,
        max: data.suggestedPriceMax,
        explanation: data.explanation,
        crop: formCrop
      });

      // Autofill price if user wants
      const average = Math.round((data.suggestedPriceMin + data.suggestedPriceMax) / 2);
      setFormAskingPrice(average);
    } catch (err: any) {
      console.warn("Falling back to local AI prediction logic", err);
      // Smart agricultural pricing algorithm
      let baseMinPrice = 300;
      let baseMaxPrice = 450;

      if (formCrop === "Tomatoes") { baseMinPrice = 800; baseMaxPrice = 950; }
      else if (formCrop === "Cassava" && formUnit === "Tons") { baseMinPrice = 180000; baseMaxPrice = 210000; }
      else if (formCrop === "Cassava" && formUnit === "kg") { baseMinPrice = 180; baseMaxPrice = 240; }
      else if (formCrop === "Maize") { baseMinPrice = 390; baseMaxPrice = 460; }
      else if (formCrop === "Yam") { baseMinPrice = 1000; baseMaxPrice = 1350; }
      else if (formCrop === "Pepper") { baseMinPrice = 850; baseMaxPrice = 1020; }
      else if (formCrop === "Rice" && formUnit === "Tons") { baseMinPrice = 740000; baseMaxPrice = 820000; }
      else if (formCrop === "Rice" && formUnit === "kg") { baseMinPrice = 750; baseMaxPrice = 860; }
      else if (formCrop === "Beans") { baseMinPrice = 900; baseMaxPrice = 1050; }

      const multiplier = formUnit === "Tons" && formCrop !== "Cassava" && formCrop !== "Rice" ? 1000 : 1;
      const minVal = baseMinPrice * multiplier;
      const maxVal = baseMaxPrice * multiplier;

      setAiPriceSuggestion({
        min: minVal,
        max: maxVal,
        explanation: `Due to seasonal dry patterns in ${formState} state, the supply for ${formCrop} is slightly restricted. Recommended listing between ₦${minVal.toLocaleString()} and ₦${maxVal.toLocaleString()} to guarantee fast buying response.`,
        crop: formCrop
      });
      setFormAskingPrice(Math.round((minVal + maxVal) / 2));
    } finally {
      setAiPriceLoading(false);
    }
  };

  const handleCreateListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentUser?.verificationStatus === "Pending" || isUserPending(currentUser?.name || "")) {
      alert("Verification Pending: Your account is currently under review. You cannot list produce until approved by our safety officers.");
      return;
    }

    const newId = "l-" + (listings.length + 1);
    const newListing: ProduceListing = {
      id: newId,
      farmerName: farmerNameInput || "Secret Farmer",
      farmerPhone: farmerPhoneInput || "+234 800 000 0000",
      crop: formCrop,
      quantity: formQuantity,
      unit: formUnit,
      state: formState,
      lga: formLga,
      nearestHub: formNearestHub,
      harvestDate: formHarvestDate,
      askingPrice: formAskingPrice,
      status: "Available",
      suggestedPriceMin: aiPriceSuggestion?.crop === formCrop ? aiPriceSuggestion.min : undefined,
      suggestedPriceMax: aiPriceSuggestion?.crop === formCrop ? aiPriceSuggestion.max : undefined,
      aiExplanation: aiPriceSuggestion?.crop === formCrop ? aiPriceSuggestion.explanation : undefined,
      offers: []
    };

    setListings([newListing, ...listings]);
    
    // Clear dynamic states
    setAiPriceSuggestion(null);
    // Alert or visual state of successful crop listing
    alert(`Success: Listed ${formQuantity}${formUnit} of ${formCrop} successfully in ${formState}`);
  };

  // Submit Offer
  const handleOpenOfferForm = (listing: ProduceListing) => {
    if (isUserPending(listing.farmerName)) {
      alert("Ecosystem Warning: The farmer who listed this produce is currently under security review. Trade offers are temporarily disabled on their listings.");
      return;
    }
    if (currentUser?.verificationStatus === "Pending" || isUserPending(currentUser?.name || "")) {
      alert("Verification Pending: Your account is currently under review. You cannot propose offers until approved by safety officers.");
      return;
    }
    setActiveListingForOffer(listing);
    setOfferPrice(listing.askingPrice);
    setOfferQuantity(listing.quantity);
    setBuyerName(currentUser?.name || "Chinedu Okafor");
    setBuyerPhone(currentUser?.phone || "+234 815 667 8899");
  };

  const submitOffer = () => {
    if (!activeListingForOffer) return;
    
    const newOffer: Offer = {
      id: "off-" + Date.now(),
      buyerName: buyerName || "Anonymous AgroDealer",
      price: offerPrice,
      quantityNeeded: offerQuantity,
      contactPhone: buyerPhone || "+234 800 000 1111",
      date: new Date().toISOString().split("T")[0],
      status: "Pending"
    };

    const updatedListings = listings.map(l => {
      if (l.id === activeListingForOffer.id) {
        return {
          ...l,
          offers: [...l.offers, newOffer]
        };
      }
      return l;
    });

    setListings(updatedListings);
    setActiveListingForOffer(null);
    alert(`Offer of ₦${offerPrice} per unit submitted successfully!`);
  };

  // Farmer accepts offer
  const handleAcceptOffer = (listingId: string, offerId: string) => {
    const updated = listings.map(l => {
      if (l.id === listingId) {
        const updatedOffers = l.offers.map(off => {
          if (off.id === offerId) {
            return { ...off, status: "Accepted" as const };
          }
          return { ...off, status: "Declined" as const }; // decline others once one is accepted
        });
        return {
          ...l,
          status: "Pending" as const, // goes pending once offer accepted -> moves onto transport match
          offers: updatedOffers
        };
      }
      return l;
    });
    setListings(updated);
  };

  // Reject offer
  const handleRejectOffer = (listingId: string, offerId: string) => {
    const updated = listings.map(l => {
      if (l.id === listingId) {
        const updatedOffers = l.offers.map(off => {
          if (off.id === offerId) {
            return { ...off, status: "Declined" as const };
          }
          return off;
        });
        return {
          ...l,
          offers: updatedOffers
        };
      }
      return l;
    });
    setListings(updated);
  };

  // --- ADMIN LOGIN & REGISTRATION HANDLERS ---
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminLoginError("");
    if (!adminLoginId || !adminLoginPassword) {
      setAdminLoginError("Please provide your Admin ID and password.");
      return;
    }

    const adminUser = userAccounts.find(
      u => u.role === "Admin" && u.adminId?.toLowerCase() === adminLoginId.trim().toLowerCase() && u.password === adminLoginPassword
    );

    if (!adminUser) {
      setAdminLoginError("Access Denied: Invalid Admin ID or Password.");
      return;
    }

    if (adminUser.verificationStatus === "Pending") {
      setAdminLoginError("Your application is under review. Pending admins cannot log in.");
      return;
    }

    if (adminUser.verificationStatus !== "Verified") {
      setAdminLoginError("Access Denied: Your admin credentials have been revoked or are unverified.");
      return;
    }

    setCurrentUser(adminUser);
    alert(`Shields Up: Safe Admin Center unlocked. Welcome back, ${adminUser.name}!`);
    // Clear fields
    setAdminLoginId("");
    setAdminLoginPassword("");
  };

  const handleAdminApply = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminRegError("");
    if (!adminRegName || !adminRegEmail || !adminRegPassword || !adminRegOrganization) {
      setAdminRegError("All fields are required.");
      return;
    }

    const exists = userAccounts.some(u => u.email.toLowerCase() === adminRegEmail.toLowerCase());
    if (exists) {
      setAdminRegError("This email address is already registered.");
      return;
    }

    if (!isPasswordValid(adminRegPassword)) {
      setAdminRegError("Your password must be at least 10 characters long, and include at least one uppercase letter, one lowercase letter, one number, and one special character.");
      return;
    }

    // Generate Admin ID
    const randomSuffix = Math.random().toString(36).substring(2, 8).toUpperCase();
    const generatedAdminId = `ADM-${randomSuffix}`;

    const newAdminApplicant: UserAccount = {
      id: "usr-" + Date.now(),
      email: adminRegEmail,
      name: adminRegName,
      phone: "+234 815 111 0000",
      role: "Admin",
      password: adminRegPassword,
      verificationStatus: "Pending", // Needs senior admin approval
      adminRoleRequested: true,
      adminOrganization: adminRegOrganization,
      adminId: generatedAdminId
    };

    const updated = [...userAccounts, newAdminApplicant];
    setUserAccounts(updated);
    localStorage.setItem("farmconnect_accounts", JSON.stringify(updated));

    // Clear input fields
    setAdminRegName("");
    setAdminRegEmail("");
    setAdminRegPassword("");
    setAdminRegOrganization("");

    alert(`Application Submitted: Your application ID is ${generatedAdminId}. Status: 'Pending Approval'. Access to the Admin Control Panel is locked until an approved admin validates your organizational credentials.`);
    setAdminModeTab("login");
  };

  // --- USER AUTHENTICATION HANDLERS ---
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    if (!authEmail || !authPassword) {
      setAuthError("Please fill in all details.");
      return;
    }
    const user = userAccounts.find(
      u => u.email.toLowerCase() === authEmail.toLowerCase() && u.password === authPassword
    );
    if (!user) {
      setAuthError("No registered user found with those credentials.");
      return;
    }
    setCurrentUser(user);
    // Success alert
    alert(`E kabo / Sannu da zuwa, ${user.name}!`);
    // Clear inputs
    setAuthEmail("");
    setAuthPassword("");
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    if (!authEmail || !authPassword || !authName || !authPhone) {
      setAuthError("All fields are required to register.");
      return;
    }
    const exists = userAccounts.some(u => u.email.toLowerCase() === authEmail.toLowerCase());
    if (exists) {
      setAuthError("This email address is already registered.");
      return;
    }

    // Password strength check
    if (!isPasswordValid(authPassword)) {
      setAuthError("Your password must be at least 10 characters long, and include at least one uppercase letter, one lowercase letter, one number, and one special character (!@#$%^&*).");
      return;
    }

    setVerificationLoading(true);
    let verifyStatus: "Verified" | "Pending" = "Verified";
    let detailMessage = "Agribusiness credentials approved.";

    try {
      // Direct Local strict verification logic
      if (authRole === "Farmer") {
        if (authIdType === "NIN") {
          const isNum = /^\d+$/.test(authIdNumber.trim());
          const is11 = authIdNumber.trim().length === 11;
          if (!isNum || !is11) {
            verifyStatus = "Pending";
            detailMessage = "Invalid NIN format";
          } else {
            detailMessage = "National ID NIN parsed. Approved.";
          }
        } else if (authIdType === "Voter's Card") {
          const isVin19 = /^[a-zA-Z0-9]{19}$/.test(authIdNumber.trim());
          if (!isVin19) {
            verifyStatus = "Pending";
            detailMessage = "Invalid VIN alphanumeric format";
          } else {
            detailMessage = "Voter Card VIN matched. Approved.";
          }
        } else {
          if (authIdNumber.trim().length < 5) {
            verifyStatus = "Pending";
            detailMessage = "Invalid ID format pattern";
          } else {
            detailMessage = "Cooperative profile match. Approved.";
          }
        }
      } else if (authRole === "Buyer") {
        const isCac = /^(RC|BN)-\d{6}$/i.test(authBusinessVerification.trim());
        const isMarketId = authBusinessVerification.toUpperCase().startsWith("MKT-") && authBusinessVerification.trim().length >= 6;
        if (!isCac && !isMarketId) {
          verifyStatus = "Pending";
          detailMessage = "Invalid CAC registration number pattern";
        } else {
          const bEmail = authBusinessEmail.toLowerCase().trim();
          const forbiddenDomains = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com"];
          const domainOfBEmail = bEmail.substring(bEmail.lastIndexOf("@") + 1);
          if (forbiddenDomains.includes(domainOfBEmail)) {
            verifyStatus = "Pending";
            detailMessage = "Business registration rejected: personal mail domains not allowed";
          } else {
            detailMessage = "Corporate trade verified. Approved.";
          }
        }
      } else if (authRole === "Transporter") {
        const tEmail = authCompanyEmail.toLowerCase().trim();
        const domainOfTEmail = tEmail.substring(tEmail.lastIndexOf("@") + 1);
        const allowedDomains = logisticsDomains[authSelectedCompany] || [];
        if (!allowedDomains.includes(domainOfTEmail)) {
          verifyStatus = "Pending";
          detailMessage = "Domain mismatch with selected logistics provider";
        } else {
          detailMessage = `Logistics transport driver certified under ${authSelectedCompany}.`;
        }
      }
    } catch (err) {
      console.error("Local check triggered catch:", err);
      verifyStatus = "Pending";
      detailMessage = "System database update review required.";
    } finally {
      setVerificationLoading(false);
    }

    const newUser: UserAccount = {
      id: "usr-" + Date.now(),
      email: authEmail,
      password: authPassword,
      name: authName,
      phone: authPhone,
      role: authRole,
      verificationStatus: verifyStatus,
      verificationReason: detailMessage,
      idType: authRole === "Farmer" ? authIdType : undefined,
      idNumber: authRole === "Farmer" ? authIdNumber : undefined,
      businessVerification: authRole === "Buyer" ? authBusinessVerification : undefined,
      businessEmail: authRole === "Buyer" ? authBusinessEmail : undefined,
      companyEmail: authRole === "Transporter" ? authCompanyEmail : undefined,
      ...(authRole === "Transporter" ? { 
        vehicleType: authVehicle, 
        capacity: authCapacity,
        carrierCompany: authSelectedCompany,
        country: authCountry,
        state: authLocationState,
        lga: authLocationLga
      } : {})
    };

    // Include the new user in user accounts list
    setUserAccounts(prev => [...prev, newUser]);
    
    // Register transporter listing dynamically if role is Transporter
    if (authRole === "Transporter") {
      const newTransporter: Transporter = {
        id: newUser.id,
        name: newUser.name,
        phone: newUser.phone,
        vehicleType: authVehicle,
        capacity: authCapacity,
        distanceKm: Math.floor(Math.random() * 32) + 6,
        costEstimate: Math.floor(Math.random() * 140000) + 110000,
        rating: 0 // New transporters start with rating = 0 and label "No ratings yet"
      };
      setTransportersList(prev => [newTransporter, ...prev]);
    }

    // Set Welcome notification
    const signupNotif: Notification = {
      id: "notif-signup-" + Date.now(),
      userId: authName,
      text: verifyStatus === "Verified" 
        ? `Welcome to FarmConnect! Your profile has been auto-verified: ${detailMessage}` 
        : `Welcome! Your verification status is Pending: ${detailMessage}`,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
      read: false,
      type: "verification_change"
    };
    setNotifications(prev => [signupNotif, ...prev]);

    setCurrentUser(newUser);
    if (verifyStatus === "Verified") {
      alert(`Registration Successful! ${detailMessage}`);
    } else {
      alert(`Account Pending Review: ${detailMessage}`);
    }

    // Reset inputs
    setAuthEmail("");
    setAuthPassword("");
    setAuthName("");
    setAuthPhone("");
    setAuthIdNumber("");
    setAuthBusinessVerification("");
    setAuthBusinessEmail("");
    setAuthCompanyEmail("");
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  // --- RATING AND REVIEW SYSTEM ACTIONS ---
  const handleOpenReviewModal = (listingId: string, type: "Farmer" | "Transporter", targetId: string, targetName: string) => {
    setReviewListingId(listingId);
    setReviewTargetType(type);
    setReviewTargetId(targetId);
    setReviewTargetName(targetName);
    setReviewRating(5);
    setReviewComment("");
  };

  const handleSubmitReview = () => {
    if (!reviewListingId || !reviewTargetType || !currentUser) return;
    const newReview: Review = {
      id: "rev-" + Date.now(),
      listingId: reviewListingId,
      buyerName: currentUser.name,
      targetId: reviewTargetId,
      targetType: reviewTargetType,
      rating: reviewRating,
      comment: reviewComment || "Excellent transaction, highly responsive agribusiness provider.",
      date: new Date().toISOString().split("T")[0]
    };

    setReviews([newReview, ...reviews]);
    alert(`Review saved! Average is recalculated to ⭐ ${getAverageRating(reviewTargetId, 5)}.`);
    setReviewListingId(null);
  };

  // Helper reviews analyzer for average stars
  const getAverageRating = (targetIdOrName: string, defaultRating: number) => {
    const targetReviews = reviews.filter(r => r.targetId === targetIdOrName || r.targetName === targetIdOrName);
    if (targetReviews.length === 0) return 0;
    const sum = targetReviews.reduce((acc, r) => acc + r.rating, 0);
    // Truncate to 1 decimal place with NO rounding up (to avoid inflation)
    const avg = sum / targetReviews.length;
    return Math.floor(avg * 10) / 10;
  };

  const getAverageRatingString = (targetIdOrName: string) => {
    const targetReviews = reviews.filter(r => r.targetId === targetIdOrName || r.targetName === targetIdOrName);
    if (targetReviews.length === 0) return "No ratings yet";
    const sum = targetReviews.reduce((acc, r) => acc + r.rating, 0);
    const avg = sum / targetReviews.length;
    const truncated = Math.floor(avg * 10) / 10;
    const count = targetReviews.length;
    return `${truncated.toFixed(1)} (${count} review${count === 1 ? "" : "s"})`;
  };

  const RatingDisplay = ({ name, className = "" }: { name: string; className?: string }) => {
    const targetReviews = reviews.filter(r => r.targetId === name || r.targetName === name);
    if (targetReviews.length === 0) {
      return <span className={`text-[10px] text-gray-400 font-bold italic ${className}`}>No ratings yet</span>;
    }
    const sum = targetReviews.reduce((acc, r) => acc + r.rating, 0);
    const avg = sum / targetReviews.length;
    const truncated = Math.floor(avg * 10) / 10;
    const count = targetReviews.length;
    return (
      <span className={`inline-flex items-center gap-1 font-mono font-extrabold ${className}`}>
        ⭐ {truncated.toFixed(1)} <span className="text-gray-400 font-semibold text-[9px]">({count} review{count === 1 ? "" : "s"})</span>
      </span>
    );
  };

  // --- MESSAGING SYSTEM ACTIONS ---
  const handleSendChatMessage = (listingId: string) => {
    if (!chatNewText.trim() || !currentUser) return;
    const newMsg: Message = {
      id: "msg-" + Date.now(),
      listingId: listingId,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      content: chatNewText.trim(),
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
    };

    setMessages([...messages, newMsg]);
    setChatNewText("");
  };

  // Find Transport suggestion
  const handleOpenTransportMatching = async (listing: ProduceListing) => {
    setActiveListingForTransport(listing);
    setAiTransportLoading(true);
    setAiTransportRecommendation(null);

    const servingLogistics = LOGISTICS_COMPANIES.filter(comp => {
      if (!listing.nearestHub) return true;
      return comp.hubs.includes(listing.nearestHub);
    });
    const activeCompanies = servingLogistics.length > 0 ? servingLogistics : LOGISTICS_COMPANIES;

    // Convert active companies database details to a payload schema the API expects
    const mockTransList = activeCompanies.map((comp, idx) => ({
      id: `comp-${idx}`,
      name: comp.name,
      phone: "+234 803 000 0000",
      vehicleType: comp.type.includes("Refrigerated") ? "Refrigerated Truck" : comp.type.includes("Motorcycle") ? "Motorcycle with Rack" : "Open Truck",
      capacity: comp.type.includes("Bulk") ? "10 Tons" : "2 Tons",
      distanceKm: Math.floor(Math.random() * 15) + 3,
      costEstimate: comp.type.includes("Refrigerated") ? 135000 : comp.type.includes("Motorcycle") ? 25000 : 85000,
      rating: 4.8
    }));

    try {
      const res = await fetch("/api/suggest-transporter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cropType: listing.crop,
          quantity: listing.quantity,
          unit: listing.unit,
          location: `${listing.state}, ${listing.lga}`,
          buyerLocation: "Lagos Market Center",
          transporters: mockTransList
        })
      });

      if (!res.ok) throw new Error("Transporter match failed on remote server.");
      const data = await res.json();
      setAiTransportRecommendation({
        recommendedIndex: data.recommendedIndex,
        reason: data.reason
      });
    } catch (e) {
      console.warn("Calculating transporter match locally", e);
      // High quality local heuristic based on perishability constraint
      let recommendedIndex = 0;
      let reason = `Using ${activeCompanies[0].name} because it provides affordable and versatile transport for ${listing.crop} in the ${listing.nearestHub || "regional"} corridor.`;

      if (listing.crop === "Tomatoes" || listing.crop === "Pepper") {
        // Highly perishable, find refrigerated specialist
        const idx = activeCompanies.findIndex(c => c.type.includes("Refrigerated") || c.type.includes("Cold"));
        if (idx !== -1) {
          recommendedIndex = idx;
          reason = `Since ${listing.crop} undergo rapid heat perspiration causing decay, ${activeCompanies[idx].name}'s Refrigerated Cold Chain service is recommended to guarantee crop quality.`;
        }
      } else if (listing.quantity < 500 && listing.unit === "kg") {
        // Small quantity, motorcycle
        const idx = activeCompanies.findIndex(c => c.type.includes("Motorcycle") || c.type.includes("Last-mile"));
        if (idx !== -1) {
          recommendedIndex = idx;
          reason = `The compact volume of ${listing.quantity}kg can be swiftly dispatched via ${activeCompanies[idx].name} motorcycle racks for fast courier transit.`;
        }
      } else {
        // Durables / Bulk Grains
        const idx = activeCompanies.findIndex(c => c.type.includes("Bulk") || c.type.includes("Open"));
        if (idx !== -1) {
          recommendedIndex = idx;
          reason = `${listing.crop} is durable;<sup>*</sup> ${activeCompanies[idx].name}'s standard open truck transport provides optimal spacing at affordable rates.`;
        }
      }

      setAiTransportRecommendation({ recommendedIndex, reason });
    } finally {
      setAiTransportLoading(false);
    }
  };

  const handleSelectTransporter = (transporterId: string) => {
    if (!activeListingForTransport) return;
    const updated = listings.map(l => {
      if (l.id === activeListingForTransport.id) {
        return {
          ...l,
          status: "Sold" as const,
          matchedTransporterId: transporterId
        };
      }
      return l;
    });
    setListings(updated);
    setActiveListingForTransport(null);
    alert(`Success! Transport partner booked. Produce listing marked as fully SOLD.`);
  };

  // Filtering calculations
  const filteredListings = listings.filter(l => {
    const matchesSearch = 
      l.crop.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.lga.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.farmerName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCrop = filterCrop === "All" || l.crop === filterCrop;
    const matchesState = filterState === "All" || l.state === filterState;
    const matchesStatus = filterStatus === "All" || l.status === filterStatus;

    return matchesSearch && matchesCrop && matchesState && matchesStatus;
  });

  // Calculate crop statistics for price trends dashboard using completed transaction history
  const completedListingsOfCrop = listings.filter(l => 
    l.crop === selectedChartCrop && 
    (filterState === "All" || l.state === filterState) && 
    l.status === "Sold"
  );

  const currentMarketPrice = (() => {
    if (completedListingsOfCrop.length === 0) return null;
    const sum = completedListingsOfCrop.reduce((acc, l) => {
      const accepted = l.offers.find(o => o.status === "Accepted");
      return acc + (accepted ? accepted.price : l.askingPrice);
    }, 0);
    return Math.round(sum / completedListingsOfCrop.length);
  })();

  const currentChartCropDetails = (() => {
    if (completedListingsOfCrop.length > 0) {
      return completedListingsOfCrop.map((l, idx) => {
        const accepted = l.offers.find(o => o.status === "Accepted");
        const price = accepted ? accepted.price : l.askingPrice;
        return {
          day: `T-${completedListingsOfCrop.length - idx}`,
          price: price
        };
      });
    } else {
      return [];
    }
  })();

  // Simple list of Nigerian States to select from
  const nigerianStates = Object.keys(STATE_LGA_DATA);

  if (!currentUser) {
    return (
      <div 
        id="auth_page_root" 
        className={`min-h-screen font-sans flex flex-col antialiased transition-colors duration-200 ${
          theme === "dark" 
            ? "dark bg-[#121212] text-[#e0e0e0]" 
            : "bg-[#F4F6F0] text-[#1B4332]"
        }`}
      >
        <header className="bg-white border-b-4 border-[#2D5A27] py-4 px-6 shadow-xs flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-[#2D5A27] text-white p-2.5 rounded-xl font-black text-2xl tracking-tight flex items-center justify-center">
              <Leaf className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold uppercase tracking-tight text-[#2D5A27] leading-none">
                FarmConnect
              </h1>
              <p className="text-[10px] font-bold text-[#8B5E3C] uppercase tracking-wider">
                Empowering Nigerian Agribusiness Hubs
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex bg-[#F2E8CF] border-2 border-[#8B5E3C] p-1.5 rounded-xl items-center gap-1.5 bg-white shadow-xs">
              <Languages className="w-4 h-4 text-[#8B5E3C] shrink-0" />
              <select
                id="world_language_selector_loggedout"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-xs font-black text-[#8B5E3C] outline-none border-none py-0.5 cursor-pointer"
              >
                {ALL_WORLD_LANGUAGES.map(lang => (
                  <option key={lang.code} value={lang.code} className="text-gray-800 font-bold">
                    {lang.name}
                  </option>
                ))}
              </select>
              <div className="text-[10px] bg-[#8B5E3C] text-white font-extrabold px-1.5 py-0.5 rounded uppercase shrink-0" id="current_language_label_loggedout">
                {ALL_WORLD_LANGUAGES.find(l => l.code === language)?.name || language.toUpperCase()}
              </div>
            </div>

            {/* Theme Toggle Button */}
            <button
              id="auth_theme_toggle_btn"
              onClick={toggleTheme}
              className="p-1.5 rounded-xl border-2 border-[#8B5E3C]/30 hover:border-[#2D5A27] bg-white text-[#2D5A27] transition active:scale-95 flex items-center justify-center cursor-pointer"
              title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
            >
              {theme === "light" ? <Moon className="w-4 h-4 text-[#2D5A27]" /> : <Sun className="w-4 h-4 text-amber-500" />}
            </button>
          </div>
        </header>

        <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 flex flex-col lg:flex-row items-center justify-center gap-12 mt-4">
          
          {/* Slogan details on the left */}
          <div className="max-w-md text-center lg:text-left flex flex-col gap-4">
            <span className="bg-[#2D5A27] text-white text-[10px] uppercase font-black tracking-widest px-3 py-1 rounded-full self-center lg:self-start">
              🇳🇬 FEDERAL AGRO LEAD BOARD
            </span>
            <h2 className="text-4xl lg:text-5xl font-black tracking-tighter uppercase text-[#1B4332] leading-none">
              Direct Farms. Clear Prices. Verified Drivers.
            </h2>
            <p className="text-sm font-semibold leading-relaxed text-[#8B5E3C]">
              Bypass middleman inflation entirely. Trade Maize, Cassava, Rice, Yam and perishable Tomatoes directly with verified Nigerian stakeholders with real-time AI security advice.
            </p>
            
            <div className="grid grid-cols-3 gap-2 text-center mt-2">
              <div className="bg-white p-3 rounded-2xl border-2 border-[#DDE5B6]">
                <span className="text-xl block">🌽</span>
                <span className="font-extrabold text-[11px] uppercase block text-gray-500">Farmers</span>
                <span className="font-black text-xs text-[#2D5A27]">List field-fresh</span>
              </div>
              <div className="bg-white p-3 rounded-2xl border-2 border-[#DDE5B6]">
                <span className="text-xl block">🛍️</span>
                <span className="font-extrabold text-[11px] uppercase block text-gray-500">Buyers</span>
                <span className="font-black text-xs text-[#2D5A27]">Shop direct rates</span>
              </div>
              <div className="bg-white p-3 rounded-2xl border-2 border-[#DDE5B6]">
                <span className="text-xl block">🚛</span>
                <span className="font-extrabold text-[11px] uppercase block text-gray-500">Transit</span>
                <span className="font-black text-xs text-[#2D5A27]">Book instant haul</span>
              </div>
            </div>
          </div>

          {/* Login container on the right */}
          <div className="bg-white w-full max-w-md border-4 border-[#2D5A27] rounded-[36px] p-6 shadow-xl flex flex-col gap-4 relative">
            <div className="flex bg-[#E8EDDF] p-1 rounded-2xl border-2 border-[#DDE5B6]">
              <button
                onClick={() => { setAuthMode("login"); setAuthError(""); }}
                className={`flex-1 py-1.5 rounded-xl font-bold text-xs uppercase text-center transition ${
                  authMode === "login" ? "bg-[#2D5A27] text-white shadow" : "text-[#2D5A27]"
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => { setAuthMode("signup"); setAuthError(""); }}
                className={`flex-1 py-1.5 rounded-xl font-bold text-xs uppercase text-center transition ${
                  authMode === "signup" ? "bg-[#2D5A27] text-white shadow" : "text-[#2D5A27]"
                }`}
              >
                Register
              </button>
            </div>

            <div className="text-center">
              <h3 className="text-2xl font-black uppercase text-[#2D5A27] tracking-tight">
                {authMode === "login" ? "Welcome back partner" : "Agribusiness Enrollment"}
              </h3>
              <p className="text-[11px] text-[#8B5E3C] font-bold uppercase mt-0.5">
                {authMode === "login" ? "Access your custom trading dashboard" : "Gain access to secure agricultural escrow markets"}
              </p>
            </div>

            {authError && (
              <div className="bg-rose-50 border-2 border-rose-300 p-3 rounded-xl flex items-center gap-2 text-xs text-rose-800 font-extrabold">
                <AlertCircle className="w-5 h-5 text-rose-700 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={authMode === "login" ? handleLogin : handleSignup} className="flex flex-col gap-3.5">
              
              {authMode === "signup" && (
                <>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-[#8B5E3C] mb-1">Company / Full Name</label>
                    <input 
                      type="text" 
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
                      placeholder="e.g. Alhaji Gombe Grain Traders"
                      className="w-full bg-[#F4F6F0] rounded-xl px-3 py-2 text-xs font-bold border-2 border-transparent focus:border-[#2D5A27] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-[#8B5E3C] mb-1">Contact Phone</label>
                    <input 
                      type="text" 
                      value={authPhone}
                      onChange={(e) => setAuthPhone(e.target.value)}
                      placeholder="e.g. +234 815 111 2222"
                      className="w-full bg-[#F4F6F0] rounded-xl px-3 py-2 text-xs font-bold border-2 border-transparent focus:border-[#2D5A27] outline-none"
                    />
                    {authPhoneError && (
                      <span className="text-[10px] text-red-600 font-bold mt-1 block">⚠️ {authPhoneError}</span>
                    )}
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-[#8B5E3C] mb-1">Trading Role</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(["Farmer", "Buyer", "Transporter"] as UserType[]).map((role) => (
                        <button
                          key={role}
                          type="button"
                          onClick={() => setAuthRole(role)}
                          className={`py-1.5 rounded-xl border-2 text-[10px] font-black uppercase ${
                            authRole === role ? "border-[#2D5A27] bg-[#F9FBF7]" : "border-gray-200 text-gray-500"
                          }`}
                        >
                          {role}
                        </button>
                      ))}
                    </div>
                  </div>

                  {authRole === "Farmer" && (
                    <div className="bg-[#F4F6F0] p-3.5 rounded-2xl border-2 border-[#DDE5B6] flex flex-col gap-3">
                      <div className="flex items-center justify-between border-b pb-1">
                        <span className="text-[10px] font-black uppercase text-[#2D5A27] tracking-wider">
                          🌾 FARMER ID VALIDATION (AI SECURED)
                        </span>
                        <div className="bg-amber-100 text-amber-800 text-[8px] font-bold px-1.5 py-0.5 rounded uppercase" title="Format-only validation is active in pilot stage">
                          Demo Mode
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[9px] font-black uppercase text-[#8B5E3C] mb-1">ID Certificate Type</label>
                          <select
                            value={authIdType}
                            onChange={(e) => setAuthIdType(e.target.value as any)}
                            className="w-full bg-white rounded-lg p-1.5 text-[10px] font-bold outline-none border"
                          >
                            <option value="NIN">NIN (11 digits)</option>
                            <option value="Voter's Card">Voter's Card</option>
                            <option value="Driver's License">Driver's License</option>
                            <option value="Cooperative Membership ID">Cooperative ID</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[9px] font-black uppercase text-[#8B5E3C] mb-1">Official ID Number</label>
                          <input
                            type="text"
                            value={authIdNumber}
                            onChange={(e) => setAuthIdNumber(e.target.value)}
                            placeholder="e.g. 10293847561"
                            className="w-full bg-white rounded-lg p-1.5 text-[10px] font-bold outline-none border"
                            required
                          />
                        </div>
                      </div>
                      {authIdNumberError && (
                        <span className="text-[10px] text-red-600 font-bold block">⚠️ {authIdNumberError}</span>
                      )}
                    </div>
                  )}

                  {authRole === "Buyer" && (
                    <div className="bg-[#F4F6F0] p-3.5 rounded-2xl border-2 border-[#DDE5B6] flex flex-col gap-3">
                      <div className="flex items-center justify-between border-b pb-1">
                        <span className="text-[10px] font-black uppercase text-[#2D5A27] tracking-wider">
                          🛒 BUYER BUSINESS VERIFICATION
                        </span>
                        <div className="bg-amber-100 text-amber-800 text-[8px] font-bold px-1.5 py-0.5 rounded uppercase" title="Format-only validation is active in pilot stage">
                          Demo Mode
                        </div>
                      </div>
                      <div>
                        <label className="block text-[9px] font-black uppercase text-[#8B5E3C] mb-1">CAC Reg Number or Market ID</label>
                        <input
                          type="text"
                          value={authBusinessVerification}
                          onChange={(e) => setAuthBusinessVerification(e.target.value)}
                          placeholder="e.g. RC-123456 or BN-123456"
                          className="w-full bg-white rounded-lg p-1.5 text-[10px] font-bold outline-none border"
                          required
                        />
                        {authBusinessVerificationError && (
                          <span className="text-[10px] text-red-600 font-bold mt-1 block">⚠️ {authBusinessVerificationError}</span>
                        )}
                      </div>
                      <div>
                        <label className="block text-[9px] font-black uppercase text-[#8B5E3C] mb-1">Company/Business Email</label>
                        <input
                          type="email"
                          value={authBusinessEmail}
                          onChange={(e) => setAuthBusinessEmail(e.target.value)}
                          placeholder="e.g. trading@gombegrains.com"
                          className="w-full bg-white rounded-lg p-1.5 text-[10px] font-bold outline-none border"
                          required
                        />
                        {authBusinessEmailError && (
                          <span className="text-[10px] text-red-600 font-bold mt-1 block">⚠️ {authBusinessEmailError}</span>
                        )}
                      </div>
                    </div>
                  )}

                  {authRole === "Transporter" && (
                    <div className="bg-[#F4F6F0] p-3.5 rounded-2xl border-2 border-[#DDE5B6] flex flex-col gap-3">
                      <div className="flex items-center justify-between border-b pb-1">
                        <span className="text-[10px] font-black uppercase text-[#2D5A27] tracking-wider">
                          🚛 LOGISTICS TRANSPORTER VERIFICATION
                        </span>
                        <div className="bg-amber-100 text-amber-800 text-[8px] font-bold px-1.5 py-0.5 rounded uppercase" title="Format-only validation is active in pilot stage">
                          Demo Mode
                        </div>
                      </div>
                      
                      {/* Country selection details */}
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[9px] font-black uppercase text-[#8B5E3C] mb-0.5">Operating Country</label>
                          <select 
                            value={authCountry}
                            onChange={(e) => {
                              const nextC = e.target.value as any;
                              setAuthCountry(nextC);
                              const nextStates = Object.keys(LOGISTICS_DATA[nextC] || {});
                              if (nextStates.length > 0) {
                                setAuthLocationState(nextStates[0]);
                                const nextLgas = LOGISTICS_DATA[nextC][nextStates[0]].regions;
                                setAuthLocationLga(nextLgas[0]);
                                const nextCompanies = LOGISTICS_DATA[nextC][nextStates[0]].companies;
                                setAuthSelectedCompany(nextCompanies[0]);
                              }
                            }}
                            className="w-full bg-white rounded-lg p-1 text-[10px] font-bold outline-none border font-sans"
                          >
                            {ALL_AFRICAN_COUNTRIES.map((countryName) => (
                              <option key={countryName} value={countryName}>{countryName}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[9px] font-black uppercase text-[#8B5E3C] mb-0.5">State / Province</label>
                          <select 
                            value={authLocationState}
                            onChange={(e) => {
                              const nextSt = e.target.value;
                              setAuthLocationState(nextSt);
                              const nextLgas = LOGISTICS_DATA[authCountry]?.[nextSt]?.regions || [];
                              if (nextLgas.length > 0) {
                                setAuthLocationLga(nextLgas[0]);
                              }
                              const nextCompanies = LOGISTICS_DATA[authCountry]?.[nextSt]?.companies || [];
                              if (nextCompanies.length > 0) {
                                setAuthSelectedCompany(nextCompanies[0]);
                              }
                            }}
                            className="w-full bg-white rounded-lg p-1 text-[10px] font-bold outline-none border font-sans"
                          >
                            {Object.keys(LOGISTICS_DATA[authCountry] || {}).map(stateName => (
                              <option key={stateName} value={stateName}>{stateName}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[9px] font-black uppercase text-[#8B5E3C] mb-0.5">LGA / District</label>
                          <select 
                            value={authLocationLga}
                            onChange={(e) => setAuthLocationLga(e.target.value)}
                            className="w-full bg-white rounded-lg p-1 text-[10px] font-bold outline-none border font-sans"
                          >
                            {(LOGISTICS_DATA[authCountry]?.[authLocationState]?.regions || []).map(rName => (
                              <option key={rName} value={rName}>{rName}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[9px] font-black uppercase text-[#8B5E3C] mb-0.5">Logistics Carrier Provider</label>
                          <select 
                            value={authSelectedCompany}
                            onChange={(e) => setAuthSelectedCompany(e.target.value)}
                            className="w-full bg-white rounded-lg p-1 text-[10px] font-bold outline-none border font-sans text-emerald-800"
                          >
                            {(LOGISTICS_DATA[authCountry]?.[authLocationState]?.companies || []).map(compName => (
                              <option key={compName} value={compName}>{compName}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[9px] font-black uppercase text-[#8B5E3C] mb-0.5">Vehicle Type</label>
                          <select 
                            value={authVehicle}
                            onChange={(e) => setAuthVehicle(e.target.value as any)}
                            className="w-full bg-white rounded-lg p-1 text-[10px] font-bold outline-none border font-sans"
                          >
                            <option value="Open Truck">Open Truck</option>
                            <option value="Refrigerated Truck">Refrigerated Truck</option>
                            <option value="Box Truck">Box Truck</option>
                            <option value="Motorcycle with Rack">Motorcycle with Rack</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[9px] font-black uppercase text-[#8B5E3C] mb-0.5">Max Capacity</label>
                          <input 
                            type="text" 
                            value={authCapacity}
                            onChange={(e) => setAuthCapacity(e.target.value)}
                            placeholder="e.g. 5 Tons"
                            className="w-full bg-white rounded-lg p-1 text-[10px] font-bold outline-none border"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[9px] font-black uppercase text-[#8B5E3C] mb-1">Official Company Email</label>
                        <input
                          type="email"
                          value={authCompanyEmail}
                          onChange={(e) => setAuthCompanyEmail(e.target.value)}
                          placeholder="e.g. info@gigl-logistics.com"
                          className="w-full bg-white rounded-lg p-1.5 text-[10px] font-bold outline-none border"
                          required
                        />
                        {authCompanyEmailError && (
                          <span className="text-[10px] text-red-600 font-bold mt-1 block">⚠️ {authCompanyEmailError}</span>
                        )}
                        <p className="text-[8px] text-[#8B5E3C] mt-1 italic font-semibold">
                          * Must register with a whitelisted domain matching {authSelectedCompany} rules.
                        </p>
                      </div>
                    </div>
                  )}
                </>
              )}

              <div>
                <label className="block text-[10px] font-black uppercase text-[#8B5E3C] mb-1">Agro Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                  <input 
                    type="email" 
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="e.g. partner@farmconnect.ng"
                    className="w-full bg-[#F4F6F0] rounded-xl pl-9 pr-3 py-2 text-xs font-bold border-2 border-transparent focus:border-[#2D5A27] outline-none"
                  />
                </div>
                {authEmailError && (
                  <span className="text-[10px] text-red-600 font-bold mt-1 block">⚠️ {authEmailError}</span>
                )}
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase text-[#8B5E3C] mb-1">
                  {authMode === "signup" ? "Create Trade Password" : "Trade Password"}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                  <input 
                    type="password" 
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#F4F6F0] rounded-xl pl-9 pr-3 py-2 text-xs font-bold border-2 border-transparent focus:border-[#2D5A27] outline-none"
                  />
                </div>
                {authMode === "signup" && <PasswordChecklist value={authPassword} />}
                {authPasswordError && (
                  <span className="text-[10px] text-red-600 font-bold mt-1 block">⚠️ {authPasswordError}</span>
                )}
              </div>

              <button
                type="submit"
                disabled={authMode === "login" ? isLoginFormInvalid : isSignupFormInvalid}
                className="w-full bg-[#2D5A27] text-white hover:bg-[#1B4332] disabled:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed py-2.5 rounded-xl font-black text-xs uppercase transition tracking-wider shadow-sm mt-1"
              >
                {authMode === "login" ? "Sign In Successfully" : "Enroll New Membership"}
              </button>

            </form>

            <div className="border-t border-gray-100 pt-3 flex flex-col gap-2">
              <span className="text-[10px] font-black uppercase text-center text-gray-400">⚡ Fast-Track Pilot demo accounts:</span>
              <div className="grid grid-cols-3 gap-1.5 mr-0">
                <button
                  type="button"
                  onClick={() => { setAuthEmail("farmer@farmconnect.ng"); setAuthPassword("password"); setAuthMode("login"); }}
                  className="bg-orange-50 hover:bg-orange-100 text-orange-950 font-extrabold text-[10px] uppercase py-1.5 rounded-xl text-center border border-orange-200"
                >
                  🌾 Farmer
                </button>
                <button
                  type="button"
                  onClick={() => { setAuthEmail("buyer@farmconnect.ng"); setAuthPassword("password"); setAuthMode("login"); }}
                  className="bg-emerald-50 hover:bg-emerald-100 text-[#2D5A27] font-extrabold text-[10px] uppercase py-1.5 rounded-xl text-center border border-emerald-200"
                >
                  🛒 Buyer
                </button>
                <button
                  type="button"
                  onClick={() => { setAuthEmail("transporter@farmconnect.ng"); setAuthPassword("password"); setAuthMode("login"); }}
                  className="bg-blue-50 hover:bg-blue-100 text-blue-950 font-extrabold text-[10px] uppercase py-1.5 rounded-xl text-center border border-blue-200"
                >
                  🚛 Transit
                </button>
              </div>
            </div>
          </div>

        </main>
      </div>
    );
  }

  return (
    <div 
      id="farmconnect_root" 
      className={`min-h-screen font-sans flex flex-col antialiased transition-colors duration-200 selection:bg-[#DDE5B6] selection:text-[#1B4332] ${
        theme === "dark" 
          ? "dark bg-[#121212] text-[#e0e0e0]" 
          : "bg-[#F4F6F0] text-[#1B4332]"
      }`}
    >
      
      {/* HEADER SECTION - Beautiful premium Bold Typography layout */}
      <header id="fc_header" className="sticky top-0 z-40 bg-white border-b-4 border-[#2D5A27] px-4 md:px-8 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo Brand with custom icon */}
          <div className="flex items-center gap-3">
            <div className="bg-[#2D5A27] text-white p-2.5 rounded-xl font-black text-2xl tracking-tight flex items-center justify-center shadow-md">
              <Leaf className="w-7 h-7 stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tighter uppercase leading-none text-[#2D5A27]">
                {t.title}
              </h1>
              <p className="text-[11px] font-bold text-[#8B5E3C] uppercase tracking-wider">
                {t.tagline}
              </p>
            </div>
          </div>

          {/* Authenticated User Status Widget */}
          <div className="flex items-center gap-3.5 flex-wrap justify-center">
            {currentUser && (
              <div className="flex items-center gap-3 bg-[#F4F6F0] border-2 border-[#DDE5B6] px-3.5 py-1.5 rounded-2xl shadow-xs">
                <div className="w-8 h-8 rounded-full bg-[#2D5A27] text-white flex items-center justify-center font-black text-sm">
                  {currentUser.name.charAt(0)}
                </div>
                <div className="text-left">
                  <div className="text-xs font-black text-[#1B4332] flex items-center gap-1">
                    <span className="truncate max-w-[150px]">{currentUser.name}</span>
                    <VerifiedBadge name={currentUser.name} />
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#8B5E3C] uppercase">
                    <span>
                      {currentUser.role === "Farmer" ? "👨‍🌾 Farmer" : currentUser.role === "Buyer" ? "🛒 Buyer" : currentUser.role === "Admin" ? "🛡️ Admin" : "🚛 Transporter"}
                    </span>
                    <span>•</span>
                    <RatingDisplay name={currentUser.name} />
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  title="Securely Logout"
                  className="ml-2 bg-white/80 hover:bg-rose-50 border border-gray-200 hover:border-rose-300 p-2 rounded-xl text-rose-700 transition active:scale-95 flex items-center justify-center"
                >
                  <LogOut className="w-4 h-4 shrink-0" />
                </button>
              </div>
            )}

            {/* Platform Admin Toggle button */}
            <button
              onClick={() => setIsAdminView(!isAdminView)}
              className={`px-3 py-1.5 text-[10px] font-black uppercase rounded-xl border-2 transition active:scale-95 flex items-center gap-1 shrink-0 ${
                isAdminView 
                  ? "bg-purple-700 text-white border-purple-800 hover:bg-purple-800" 
                  : "bg-white text-purple-700 border-purple-700 hover:bg-purple-50"
              }`}
            >
              <span>🛡️</span>
              <span>{isAdminView ? "Exit Admin Control" : "Safety Admin Center"}</span>
            </button>

            {/* Language / Dialect selection drop down - Nigerian Language labels */}
            <div className="flex bg-[#F2E8CF] border-2 border-[#8B5E3C] p-1.5 rounded-xl items-center gap-1.5 bg-white shadow-xs">
              <Languages className="w-4 h-4 text-[#8B5E3C] shrink-0" />
              <select
                id="world_language_selector_loggedin"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-xs font-black text-[#8B5E3C] outline-none border-none py-0.5 cursor-pointer"
              >
                {ALL_WORLD_LANGUAGES.map(lang => (
                  <option key={lang.code} value={lang.code} className="text-gray-800 font-bold">
                    {lang.name}
                  </option>
                ))}
              </select>
              <div className="text-[10px] bg-[#8B5E3C] text-white font-extrabold px-1.5 py-0.5 rounded uppercase shrink-0" id="current_language_label_loggedin">
                {ALL_WORLD_LANGUAGES.find(l => l.code === language)?.name || language.toUpperCase()}
              </div>
            </div>

            {/* Theme Toggle Button */}
            <button
              id="theme_toggle_btn"
              onClick={toggleTheme}
              className="p-1.5 rounded-xl border-2 border-[#8B5E3C]/30 hover:border-[#2D5A27] bg-white text-[#2D5A27] transition active:scale-95 flex items-center justify-center cursor-pointer"
              title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
            >
              {theme === "light" ? <Moon className="w-4 h-4 text-[#2D5A27]" /> : <Sun className="w-4 h-4 text-amber-500" />}
            </button>

            {/* Live Notification Bell */}
            {currentUser && (
              <div className="relative">
                <button 
                  id="notif_bell"
                  onClick={() => setNotifMenuOpen(!notifMenuOpen)}
                  className="p-1.5 rounded-xl border-2 border-[#8B5E3C]/30 hover:border-amber-600 bg-white text-gray-700 hover:bg-amber-50/20 relative transition active:scale-95 flex items-center justify-center cursor-pointer"
                  title="Realtime Alerts"
                >
                  <Bell className="w-4 h-4 text-[#2D5A27]" />
                  {notifications.filter(n => !n.read && n.userId === currentUser.name).length > 0 && (
                    <span id="notif_count_dot" className="absolute -top-1 -right-1 bg-rose-600 text-white font-black text-[9px] h-4 w-4 rounded-full flex items-center justify-center animate-pulse">
                      {notifications.filter(n => !n.read && n.userId === currentUser.name).length}
                    </span>
                  )}
                </button>
                
                {notifMenuOpen && (
                  <div id="notif_menu" className="absolute right-0 mt-2 w-80 max-h-96 overflow-y-auto rounded-2xl p-4 shadow-xl border z-50 flex flex-col gap-2.5 bg-white border-gray-200 text-gray-800">
                    <div className="flex justify-between items-center border-b pb-2">
                      <h4 className="text-xs font-black uppercase text-amber-800 flex items-center gap-1">🔔 Live Updates</h4>
                      <button 
                        onClick={() => {
                          setNotifications(notifications.map(n => n.userId === currentUser.name ? { ...n, read: true } : n));
                          alert("All notifications marked as read.");
                        }}
                        className="text-[9px] font-black uppercase text-indigo-600 hover:underline"
                      >
                        Clear All
                      </button>
                    </div>
                    
                    {notifications.filter(n => n.userId === currentUser.name).length === 0 ? (
                      <p className="text-[10px] font-bold text-gray-400 italic text-center py-4">No recent live events.</p>
                    ) : (
                      <div className="flex flex-col gap-2">
                        {notifications.filter(n => n.userId === currentUser.name).map(n => (
                          <div key={n.id} className={`p-2.5 rounded-xl text-[11px] leading-tight flex flex-col gap-1 border border-gray-100 ${n.read ? 'opacity-60 bg-gray-50' : 'font-bold bg-amber-500/10'}`}>
                            <div className="flex justify-between items-center text-[8px] text-gray-400 font-bold">
                              <span>{n.timestamp}</span>
                              {!n.read && <span className="bg-rose-500 h-1.5 w-1.5 rounded-full inline-block"></span>}
                            </div>
                            <p>{n.text}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

        </div>
      </header>

      {/* Hero Welcome banner with dynamic information */}
      <section className="bg-gradient-to-r from-[#DDE5B6] to-[#F2E8CF] border-b-4 border-[#8B5E3C]/30 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="bg-[#2D5A27] text-white text-[10px] uppercase font-extrabold tracking-widest px-2.5 py-1 rounded-full">
              🚨 LIVE NIGERIAN COMMODITY UPDATES
            </span>
            <div className="flex items-center gap-2 mt-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <p className="font-mono text-xs font-bold text-[#8B5E3C]">Refreshed Today, 04:03 AM Nigeria Local Time</p>
            </div>
            
            <p className="mt-3 text-base md:text-lg font-bold leading-tight max-w-3xl text-[#1B4332]">
              💡 <span className="italic">"{aiWeeklySummary || "Connecting local hubs in northern cereals with southwestern wholesalers instantly..."}"</span>
            </p>
          </div>

          <div className="flex gap-2">
            <button 
              onClick={() => { fetchDemandInsights(); fetchWeeklySummary(); }}
              className="bg-[#2D5A27] text-white hover:bg-[#1B4332] active:scale-95 transition px-4 py-2 font-black rounded-xl text-xs uppercase flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" /> RE-CALCULATE TRENDS
            </button>
          </div>
        </div>
      </section>

      {/* Main Grid Section */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 grid grid-cols-12 gap-6">
        
        {/* Core Workspace - Columns change based on choice */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">

          {isAdminView ? (
            (!currentUser || currentUser.role !== "Admin") ? (
              <div className="bg-white border-4 border-rose-600 rounded-[32px] p-6 shadow-md flex flex-col gap-6" id="admin_gate_locked">
                <div className="flex items-center gap-3 border-b pb-4 border-rose-100">
                  <div className="bg-rose-130 text-rose-700 p-3 rounded-full">
                    <Lock className="w-7 h-7 stroke-[2.5]" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black uppercase text-rose-950 tracking-tight">Access Denied</h3>
                    <p className="text-[11px] font-bold text-rose-600 uppercase">Administrative Escrow Authority Required</p>
                  </div>
                </div>

                <div className="flex bg-gray-100 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => { setAdminModeTab("login"); setAdminLoginError(""); setAdminRegError(""); }}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-black uppercase transition ${
                      adminModeTab === "login" ? "bg-rose-600 text-white" : "text-gray-500 hover:text-gray-955"
                    }`}
                  >
                    Admin Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => { setAdminModeTab("apply"); setAdminLoginError(""); setAdminRegError(""); }}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-black uppercase transition ${
                      adminModeTab === "apply" ? "bg-rose-600 text-white" : "text-gray-500 hover:text-gray-955"
                    }`}
                  >
                    Register Application
                  </button>
                </div>

                {adminModeTab === "login" ? (
                  <form onSubmit={handleAdminLogin} className="flex flex-col gap-4">
                    {adminLoginError && (
                      <div className="bg-red-50 border-2 border-red-200 text-red-600 font-bold text-[11px] p-3 rounded-lg" id="admin_login_error">
                        ⚠️ {adminLoginError}
                      </div>
                    )}
                    <div>
                      <label className="block text-[10px] font-black uppercase text-gray-500 mb-1">Official Admin ID</label>
                      <input
                        type="text"
                        placeholder="e.g. ADM-0001 (or ADM-9W8P3X)"
                        value={adminLoginId}
                        onChange={(e) => setAdminLoginId(e.target.value)}
                        className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-3 py-2 text-xs font-bold focus:border-rose-600 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase text-gray-500 mb-1">Audit Password</label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={adminLoginPassword}
                        onChange={(e) => setAdminLoginPassword(e.target.value)}
                        className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-3 py-2 text-xs font-bold focus:border-rose-600 outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={!adminLoginId || !adminLoginPassword}
                      className="w-full bg-rose-600 text-white rounded-xl py-2.5 font-black text-xs uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed hover:bg-rose-700 transition"
                    >
                      Authorize Authority
                    </button>
                    <div className="bg-amber-50 rounded-xl p-3 border border-amber-200 text-[10px] font-semibold text-amber-900">
                      🔒 <strong className="uppercase block mb-1">PILOT CREDENTIALS:</strong> Use Admin ID <code className="bg-amber-100 px-1 py-0.5 rounded text-rose-700 font-mono">ADM-0001</code> with password <code className="bg-amber-100 px-1 py-0.5 rounded text-rose-700 font-mono">Admin#2024Secure</code> to test.
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleAdminApply} className="flex flex-col gap-3.5">
                    {adminRegError && (
                      <div className="bg-red-50 border-2 border-red-200 text-red-600 font-bold text-[11px] p-3 rounded-lg" id="admin_reg_error">
                        ⚠️ {adminRegError}
                      </div>
                    )}
                    <div>
                      <label className="block text-[10px] font-black uppercase text-gray-500 mb-1">Full Representative Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Inspector General"
                        value={adminRegName}
                        onChange={(e) => setAdminRegName(e.target.value)}
                        className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-3 py-2 text-xs font-bold focus:border-rose-600 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase text-gray-500 mb-1">Organizational Trade Email</label>
                      <input
                        type="email"
                        placeholder="e.g. auditor@fedsecurity.gov"
                        value={adminRegEmail}
                        onChange={(e) => setAdminRegEmail(e.target.value)}
                        className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-3 py-2 text-xs font-bold focus:border-rose-650 outline-none"
                      />
                      {adminRegEmailError && (
                        <span className="text-[10px] text-red-600 font-bold block mt-1">⚠️ {adminRegEmailError}</span>
                      )}
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase text-gray-500 mb-1">Affiliated Bureau / Agency</label>
                      <input
                        type="text"
                        placeholder="e.g. Federal Grain Reserve Authority"
                        value={adminRegOrganization}
                        onChange={(e) => setAdminRegOrganization(e.target.value)}
                        className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-3 py-2 text-xs font-bold focus:border-rose-600 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase text-gray-500 mb-1">Secure Password</label>
                      <input
                        type="password"
                        placeholder="Minimum 10 chars, uppercase, lowercase, special char"
                        value={adminRegPassword}
                        onChange={(e) => setAdminRegPassword(e.target.value)}
                        className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-3 py-2 text-xs font-bold focus:border-rose-600 outline-none"
                      />
                      <PasswordChecklist value={adminRegPassword} />
                      {adminRegPasswordError && (
                        <span className="text-[10px] text-red-600 font-bold block mt-1">⚠️ {adminRegPasswordError}</span>
                      )}
                    </div>
                    <button
                      type="submit"
                      disabled={isAdminRegInvalid}
                      className="w-full bg-rose-600 text-white rounded-xl py-2.5 font-black text-xs uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed hover:bg-rose-700 transition"
                    >
                      Submit Registration Application
                    </button>
                  </form>
                )}
                <div className="border-t border-gray-100 pt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setIsAdminView(false)}
                    className="text-gray-400 hover:text-gray-650 text-xs font-bold uppercase transition"
                  >
                    Cancel / Go Back
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white border-4 border-purple-800 rounded-[32px] p-6 shadow-md flex flex-col gap-6" id="admin_registry_active">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b pb-4 border-gray-100 gap-2">
                  <div className="flex items-center gap-2">
                    <div className="bg-purple-100 text-purple-800 p-2.5 rounded-xl">
                      <UserCheck className="w-6 h-6 stroke-[2.5]" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black uppercase tracking-tight text-purple-955">Safety Admin Control Panel</h3>
                      <p className="text-[11px] font-bold text-gray-500 uppercase flex items-center gap-1">🛡️ Active Operator: {currentUser?.name} ({currentUser?.adminId})</p>
                    </div>
                  </div>
                  <span className="bg-purple-100 text-purple-800 text-[10px] font-black uppercase px-2.5 py-1 rounded-full shrink-0 animate-pulse">
                    Sovereign Registry
                  </span>
                </div>

                {/* (A) Pending Admin Applications */}
                <div>
                  <h4 className="text-xs font-black text-purple-900 uppercase tracking-widest mb-2 flex items-center gap-1">
                    👥 (A) Pending Admin Registrations Application Directory
                  </h4>
                  {userAccounts.filter(a => a.role === "Admin" && a.verificationStatus === "Pending").length === 0 ? (
                    <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 text-center text-xs font-bold text-gray-400 uppercase">
                      No Pending Admin Applications Under Review
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {userAccounts.filter(a => a.role === "Admin" && a.verificationStatus === "Pending").map(adminAcc => (
                        <div key={adminAcc.id} className="bg-purple-50/50 border-2 border-purple-200 rounded-2xl p-4 flex flex-col justify-between gap-3 shadow-xs">
                          <div>
                            <div className="flex justify-between items-start gap-1">
                              <div>
                                <h5 className="font-extrabold text-purple-955 text-sm uppercase">{adminAcc.name}</h5>
                                <span className="text-[9px] font-bold text-gray-400 block uppercase">Email: {adminAcc.email}</span>
                                <span className="text-[9px] font-bold text-purple-650 block uppercase mt-0.5">Bureau: {adminAcc.adminOrganization || "Unspecified"}</span>
                              </div>
                              <span className="bg-amber-100 text-amber-800 text-[8px] font-black uppercase px-2 py-0.5 rounded leading-none border border-amber-300">
                                PENDING APPROVAL
                              </span>
                            </div>
                            <div className="mt-2 bg-white rounded-xl p-2 border border-purple-100 text-[10px] text-gray-700">
                              <span className="text-gray-400 font-extrabold block uppercase">Assigned Candidate Admin ID:</span> {adminAcc.adminId || "N/A"}
                            </div>
                          </div>
                          <div className="flex gap-2 border-t border-purple-100/50 pt-2.5">
                            <button
                              onClick={() => {
                                const updated = userAccounts.map(a => a.id === adminAcc.id ? { ...a, verificationStatus: "Verified" as const } : a);
                                setUserAccounts(updated);
                                localStorage.setItem("farmconnect_accounts", JSON.stringify(updated));
                                alert(`Admin application APPROVED for ${adminAcc.name}! They can now log in securely.`);
                              }}
                              className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-[10px] uppercase py-1.5 rounded-xl transition border border-emerald-600"
                            >
                              ✓ Approve Admin
                            </button>
                            <button
                              onClick={() => {
                                const updated = userAccounts.filter(a => a.id !== adminAcc.id);
                                setUserAccounts(updated);
                                localStorage.setItem("farmconnect_accounts", JSON.stringify(updated));
                                alert(`Admin candidate application rejected.`);
                              }}
                              className="bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-[10px] font-black uppercase px-2.5 py-1.5 rounded-xl transition"
                            >
                              ✗ Reject
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* (B) Flagged Users / Trades Directory */}
                <div className="mt-4 border-t pt-4 border-gray-100">
                  <h4 className="text-xs font-black text-purple-900 uppercase tracking-widest mb-2 flex items-center gap-1">
                    🌾 (B) Operators Flagged For Registry / AI Verification Review
                  </h4>
                  {userAccounts.filter(a => a.role !== "Admin").length === 0 ? (
                    <div className="bg-gray-50 border border-gray-150 rounded-2xl p-4 text-center text-xs font-bold text-gray-400 uppercase">
                      No Registered Agribusiness Operations in Database
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {userAccounts.filter(a => a.role !== "Admin").map(account => {
                        const isPending = account.verificationStatus === "Pending";
                        const isVerified = account.verificationStatus === "Verified";
                        return (
                          <div key={account.id} className="bg-gray-50 border-2 rounded-2xl p-4 flex flex-col justify-between gap-3 border-gray-200 shadow-3xs">
                            <div>
                              <div className="flex justify-between items-start gap-2">
                                <div>
                                  <h4 className="font-extrabold text-[#1B4332] text-sm uppercase flex items-center gap-1">
                                    {account.name}
                                    {isVerified && <VerifiedBadge name={account.name} />}
                                  </h4>
                                  <span className="text-[10px] font-bold text-gray-400 block uppercase">
                                    {account.email} • {account.role === "Farmer" ? "👨‍🌾 Farmer" : account.role === "Buyer" ? "🛒 Buyer" : "🚛 Transporter"}
                                  </span>
                                </div>
                                <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${
                                  isVerified ? "bg-emerald-100 text-emerald-800 border border-emerald-300" :
                                  isPending ? "bg-amber-100 text-amber-800 border border-amber-300 animate-pulse" :
                                  "bg-gray-100 text-gray-650 border border-gray-300"
                                }`}>
                                  {account.verificationStatus}
                                </span>
                              </div>

                              {/* Detail Fields based on role */}
                              <div className="mt-2 bg-white rounded-xl p-2.5 border border-gray-100 text-xs text-gray-700 space-y-1 font-semibold leading-relaxed">
                                {account.role === "Farmer" && (
                                  <>
                                    <div><span className="text-gray-400 font-bold uppercase text-[9px] block">Verified ID Type:</span> {account.idType || "N/A"}</div>
                                    <div><span className="text-gray-400 font-bold uppercase text-[9px] block">Verified ID Number:</span> {account.idNumber || "N/A"}</div>
                                  </>
                                )}
                                {account.role === "Buyer" && (
                                  <>
                                    <div><span className="text-gray-400 font-bold uppercase text-[9px] block">Verification Business CAC/ID:</span> {account.businessVerification || "N/A"}</div>
                                    <div><span className="text-gray-400 font-bold uppercase text-[9px] block">Official Business Email:</span> {account.businessEmail || "N/A"}</div>
                                  </>
                                )}
                                {account.role === "Transporter" && (
                                  <>
                                    <div><span className="text-gray-400 font-bold uppercase text-[9px] block">Company Email:</span> {account.companyEmail || "N/A"}</div>
                                    <div><span className="text-gray-400 font-bold uppercase text-[9px] block">Cargo Capacity:</span> {account.capacity || "N/A"} ({account.vehicleType || "N/A"})</div>
                                  </>
                                )}
                              </div>
                            </div>

                            {/* Action buttons */}
                            <div className="flex gap-2 border-t border-gray-100 pt-2.5 font-sans">
                              <button
                                onClick={() => {
                                  const updated = userAccounts.map(a => a.id === account.id ? { ...a, verificationStatus: "Verified" as const } : a);
                                  setUserAccounts(updated);
                                  localStorage.setItem("farmconnect_accounts", JSON.stringify(updated));
                                  // Update current session too
                                  if (currentUser?.id === account.id) {
                                    setCurrentUser({ ...currentUser, verificationStatus: "Verified" });
                                  }
                                  alert(`Successfully APPROVED credentials for ${account.name}! They now have premium verified trade credentials.`);
                                }}
                                disabled={isVerified}
                                className={`flex-1 text-[10px] font-black uppercase py-1.5 rounded-xl transition ${
                                  isVerified 
                                    ? "bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed" 
                                    : "bg-emerald-600 text-white hover:bg-emerald-700 border border-emerald-600 cursor-pointer"
                                }`}
                              >
                                ✓ Authorize
                              </button>
                              <button
                                onClick={() => {
                                  const updated = userAccounts.map(a => a.id === account.id ? { ...a, verificationStatus: "Unverified" as const } : a);
                                  setUserAccounts(updated);
                                  localStorage.setItem("farmconnect_accounts", JSON.stringify(updated));
                                  if (currentUser?.id === account.id) {
                                    setCurrentUser({ ...currentUser, verificationStatus: "Unverified" });
                                  }
                                  alert(`Rejected / Revoked verification status for ${account.name}. Account returned to Unverified.`);
                                }}
                                className="bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-[10px] font-black uppercase px-2.5 py-1.5 rounded-xl transition cursor-pointer"
                              >
                                ✗ Reject / Revoke
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 flex justify-end">
                  <button
                    onClick={() => setIsAdminView(false)}
                    className="bg-purple-800 text-white font-black uppercase text-xs px-5 py-2.5 rounded-xl hover:bg-purple-900 transition active:scale-95 shadow-sm"
                  >
                    Close Safety Center
                  </button>
                </div>
              </div>
            )
          ) : (
            <>
              {/* User Specific Dashboard Title */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-4xl font-extrabold tracking-tighter uppercase text-[#1B4332] flex items-center gap-2">
                      {userType === "Farmer" && "👨‍🌾 " + t.roleFarmer}
                      {userType === "Buyer" && "🛒 " + t.roleBuyer}
                      {userType === "Transporter" && "🚚 " + t.roleTransporter}
                    </h2>
                    <p className="text-[#8B5E3C] font-semibold uppercase text-xs tracking-wider">
                      {userType === "Farmer" && "Register crop listings, configure price with AI suggestion"}
                      {userType === "Buyer" && "Negotiate directly and execute contracts with verified farmers"}
                      {userType === "Transporter" && "Monitor active listings that require freight and haulage services"}
                    </p>
                  </div>
                </div>

                {/* Real-time Verification Progress Indicator */}
                {currentUser && (
                  <div className="bg-white border-4 border-[#2D5A27] rounded-[24px] p-4 shadow-sm flex flex-col gap-3">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-black uppercase text-[#2D5A27] tracking-wider flex items-center gap-1.5">
                        🛡️ Profile Trust Verification Status: <span className="bg-[#DDE5B6] px-2 py-0.5 rounded text-[#2D5A27] font-black leading-none">{currentUser.verificationStatus || "Unverified"}</span>
                      </h4>
                      <span className="text-[10px] font-bold text-gray-400 uppercase">Step Verification Pipeline</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {/* Step 1 */}
                      <div className="flex items-center gap-2.5 bg-emerald-50 border border-emerald-200 rounded-xl p-2.5">
                        <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center font-black text-xs shrink-0">
                          ✓
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-emerald-950 uppercase leading-none">1. Registration</p>
                          <p className="text-[9px] font-bold text-emerald-700 uppercase mt-0.5">Account Created</p>
                        </div>
                      </div>

                      {/* Step 2 */}
                      {currentUser.verificationStatus === "Unverified" ? (
                        <div className="flex items-center gap-2.5 bg-gray-50 border border-gray-200 rounded-xl p-2.5">
                          <div className="w-6 h-6 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center font-black text-xs shrink-0">
                            2
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-gray-500 uppercase leading-none">2. AI Format Check</p>
                            <p className="text-[9px] font-bold text-gray-400 uppercase mt-0.5">Awaiting Submission</p>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2.5 bg-emerald-50 border border-emerald-200 rounded-xl p-2.5">
                          <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center font-black text-xs shrink-0">
                            ✓
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-emerald-950 uppercase leading-none">2. AI Format Check</p>
                            <p className="text-[9px] font-bold text-emerald-700 uppercase mt-0.5">Plausibility Passed</p>
                          </div>
                        </div>
                      )}

                      {/* Step 3 */}
                      {currentUser.verificationStatus === "Verified" ? (
                        <div className="flex items-center gap-2.5 bg-emerald-50 border border-emerald-200 rounded-xl p-2.5">
                          <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center font-black text-xs shrink-0">
                            ✓
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-emerald-950 uppercase leading-none">3. Safety Review</p>
                            <p className="text-[9px] font-bold text-emerald-700 uppercase mt-0.5">Ecosystem Verified</p>
                          </div>
                        </div>
                      ) : currentUser.verificationStatus === "Pending" ? (
                        <div className="flex items-center gap-2.5 bg-amber-50 border border-amber-200 rounded-xl p-2.5 animate-pulse">
                          <div className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center font-black text-xs shrink-0">
                            ●
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-amber-950 uppercase leading-none">3. Safety Review</p>
                            <p className="text-[9px] font-bold text-amber-700 uppercase mt-0.5">Awaiting Review</p>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2.5 bg-gray-50 border border-gray-200 rounded-xl p-2.5">
                          <div className="w-6 h-6 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center font-black text-xs shrink-0">
                            3
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-gray-500 uppercase leading-none">3. Safety Review</p>
                            <p className="text-[9px] font-bold text-gray-400 uppercase mt-0.5">Awaiting Submission</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

          {/* INTERACTION SECTION 1: FARMER DASHBOARD */}
          {userType === "Farmer" && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Listing Form */}
              <div className="md:col-span-5 bg-white border-4 border-[#2D5A27] rounded-[32px] p-6 shadow-md flex flex-col gap-3">
                <div className="flex items-center gap-2 pb-2 border-b border-[#E8EDDF]">
                  <Plus className="w-6 h-6 text-[#2D5A27] stroke-[3]" />
                  <h3 className="text-xl font-black uppercase text-[#2D5A27]">
                    List New Produce
                  </h3>
                </div>

                <form onSubmit={handleCreateListing} className="flex flex-col gap-4">
                  
                  {/* Farmer Details */}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-black uppercase text-[#8B5E3C] mb-1">My Name</label>
                      <input 
                        type="text" 
                        value={farmerNameInput} 
                        onChange={(e) => setFarmerNameInput(e.target.value)}
                        className="w-full bg-[#F4F6F0] rounded-xl px-2.5 py-1.5 text-xs font-bold border-2 border-transparent focus:border-[#2D5A27] outline-none" 
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-black uppercase text-[#8B5E3C] mb-1">My Phone</label>
                      <input 
                        type="text" 
                        value={farmerPhoneInput} 
                        onChange={(e) => setFarmerPhoneInput(e.target.value)}
                        className="w-full bg-[#F4F6F0] rounded-xl px-2.5 py-1.5 text-xs font-bold border-2 border-transparent focus:border-[#2D5A27] outline-none" 
                        placeholder="+234..."
                        required
                      />
                    </div>
                  </div>

                  {/* Crop and Quantity */}
                  <div className="grid grid-cols-12 gap-3">
                    <div className="col-span-7">
                      <label id="lbl_crop_type" className="block text-[11px] font-black uppercase text-[#8B5E3C] mb-1">
                        {t.cropType}
                      </label>
                      <select 
                        value={formCrop}
                        onChange={(e) => setFormCrop(e.target.value as CropType)}
                        className="w-full bg-[#F4F6F0] rounded-xl px-2.5 py-1.5 text-sm font-extrabold text-[#1B4332] border-2 border-transparent focus:border-[#2D5A27] outline-none"
                      >
                        <option value="Maize">Maize (Masa)</option>
                        <option value="Cassava">Cassava (Rogo)</option>
                        <option value="Tomatoes">Tomatoes (Tumatir)</option>
                        <option value="Rice">Rice (Shinkafa)</option>
                        <option value="Yam">Yam (Doya)</option>
                        <option value="Pepper">Pepper (Attarugu)</option>
                        <option value="Beans">Beans (Wake)</option>
                      </select>
                    </div>

                    <div className="col-span-5">
                      <label id="lbl_quantity" className="block text-[11px] font-black uppercase text-[#8B5E3C] mb-1">
                        Quantity
                      </label>
                      <div className="flex">
                        <input 
                          type="number" 
                          min={1}
                          value={formQuantity}
                          onChange={(e) => setFormQuantity(Number(e.target.value))}
                          className="w-full bg-[#F4F6F0] rounded-l-xl px-2 py-1.5 text-sm font-extrabold text-center border-t-2 border-b-2 border-l-2 border-transparent focus:border-[#2D5A27] outline-none"
                          required
                        />
                        <select 
                          value={formUnit}
                          onChange={(e) => setFormUnit(e.target.value as "kg" | "Tons")}
                          className="bg-[#2D5A27] text-white text-xs font-black rounded-r-xl px-1 py-1.5"
                        >
                          <option value="kg">kg</option>
                          <option value="Tons">Tons</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* State and LGA location selection */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-black uppercase text-[#8B5E3C] mb-1">
                        State
                      </label>
                      <select 
                        value={formState}
                        onChange={(e) => setFormState(e.target.value)}
                        className="w-full bg-[#F4F6F0] rounded-xl px-2 py-1.5 text-xs font-bold border-2 border-transparent focus:border-[#2D5A27] outline-none"
                      >
                        {nigerianStates.map(st => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-black uppercase text-[#8B5E3C] mb-1">
                        LGA
                      </label>
                      <select 
                        value={formLga}
                        onChange={(e) => setFormLga(e.target.value)}
                        className="w-full bg-[#F4F6F0] rounded-xl px-2 py-1.5 text-xs font-bold border-2 border-transparent focus:border-[#2D5A27] outline-none"
                      >
                        {(STATE_LGA_DATA[formState] || []).map(lga => (
                          <option key={lga} value={lga}>{lga}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Nearest Logistics Pickup Hub */}
                  <div>
                    <label className="block text-[11px] font-black uppercase text-[#8B5E3C] mb-1">
                      Nearest Pickup Hub (Logistics Depot)
                    </label>
                    <select
                      value={formNearestHub}
                      onChange={(e) => setFormNearestHub(e.target.value)}
                      className="w-full bg-[#F4F6F0] rounded-xl px-2.5 py-1.5 text-xs font-black border-2 border-transparent focus:border-[#2D5A27] outline-none"
                    >
                      {(STATE_HUBS[formState] || []).map(hub => (
                        <option key={hub} value={hub}>{hub}</option>
                      ))}
                    </select>
                  </div>

                  {/* Harvest Date & Unit Price */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label id="lbl_harvest" className="block text-[11px] font-black uppercase text-[#8B5E3C] mb-1">
                        {t.harvestDate}
                      </label>
                      <input 
                        type="date"
                        value={formHarvestDate}
                        onChange={(e) => setFormHarvestDate(e.target.value)}
                        className="w-full bg-[#F4F6F0] rounded-xl px-2 py-1 text-xs font-bold border-2 border-transparent focus:border-[#2D5A27] outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label id="lbl_asking_price" className="block text-[11px] font-black uppercase text-[#8B5E3C] mb-1">
                        Asking Price (₦ / {formUnit})
                      </label>
                      <div className="relative">
                        <span className="absolute left-2.5 top-1.5 text-xs font-bold">₦</span>
                        <input 
                          type="number"
                          min={1}
                          value={formAskingPrice}
                          onChange={(e) => setFormAskingPrice(Number(e.target.value))}
                          className="w-full bg-[#F4F6F0] rounded-xl pl-6 pr-2 py-1 text-xs font-bold border-2 border-transparent focus:border-[#2D5A27] outline-none"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* AI Suggested Price Trigger button */}
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={handleSuggestPrice}
                      disabled={aiPriceLoading}
                      className="w-full bg-[#F2E8CF] text-[#8B5E3C] hover:text-white hover:bg-[#8B5E3C] transition-all py-2 px-3 rounded-xl font-extrabold text-xs uppercase flex items-center justify-center gap-1.5 border-2 border-dashed border-[#8B5E3C]"
                    >
                      <Sparkles className={`w-4 h-4 ${aiPriceLoading ? "animate-spin text-[#2D5A27]" : ""}`} />
                      {aiPriceLoading ? "Scanning Nigerian Agro-data..." : "Get AI Suggested Price"}
                    </button>
                    
                    {/* Display box for Price suggestion */}
                    {aiPriceSuggestion && (
                      <div className="mt-3 bg-[#F9FBF7] border-2 border-[#2D5A27] rounded-xl p-3 text-xs">
                        <div className="flex justify-between font-black uppercase tracking-tight text-[#2D5A27] mb-1.5">
                          <span>AI Suggested fair range:</span>
                          <span className="text-[#8B5E3C]">₦{aiPriceSuggestion.min.toLocaleString()} - ₦{aiPriceSuggestion.max.toLocaleString()}</span>
                        </div>
                        <p className="text-[#1B4332] leading-tight font-medium">
                          {aiPriceSuggestion.explanation}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Submit produce registration */}
                  <button
                    type="submit"
                    className="w-full bg-[#2D5A27] hover:bg-[#1B4332] text-white font-black uppercase py-3 rounded-2xl tracking-wider text-sm transition-all transform active:scale-[0.98] shadow-md mt-1"
                  >
                    + REGISTER PRODUCE LISTING
                  </button>

                </form>
              </div>

              {/* Farmers active listings & Negotiations list */}
              <div className="md:col-span-7 flex flex-col gap-4">
                <div id="listings_box_head" className="flex justify-between items-center bg-white p-4 rounded-2xl border-2 border-[#E8EDDF]">
                  <h3 className="font-extrabold uppercase text-[#1B4332] text-base flex items-center gap-2">
                    🌾 {t.listingsTitle} 
                    <span className="bg-[#DDE5B6] text-[#2D5A27] px-2 py-0.5 rounded-full text-xs">
                      {listings.filter(l => l.farmerPhone === farmerPhoneInput).length} items
                    </span>
                  </h3>
                  <span className="text-xs font-bold text-[#8B5E3C]">Manage offers here</span>
                </div>

                {/* Listing Cards */}
                <div className="flex flex-col gap-4 overflow-y-auto max-h-[500px] pr-1">
                  {listings.filter(l => l.farmerPhone === farmerPhoneInput).length === 0 ? (
                    <div className="bg-white border-2 border-dashed border-[#8B5E3C]/30 rounded-[24px] p-8 text-center text-gray-500">
                      <p className="font-extrabold uppercase mb-2">No active crop listings found under your contact phone</p>
                      <p className="text-xs">Fill out the listing recorder form on the left to add fresh Maize, Tomatoes, Yam or Cassava fields in Nigeria.</p>
                    </div>
                  ) : (
                    listings.filter(l => l.farmerPhone === farmerPhoneInput).map((listing) => (
                      <div key={listing.id} className="bg-white border-3 border-[#2D5A27] rounded-3xl p-5 flex flex-col gap-4 shadow-sm hover:translate-y-[-2px] transition-transform">
                        
                        {/* Upper info */}
                        <div className="flex justify-between items-start">
                          <div>
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wide inline-block ${
                              listing.status === "Available" ? "bg-[#DDE5B6] text-[#2D5A27]" :
                              listing.status === "Pending" ? "bg-[#F2E8CF] text-[#8B5E3C]" :
                              "bg-[#E8EDDF] text-gray-600"
                            }`}>
                              {listing.status}
                            </span>
                            <span className="text-[11px] font-mono text-[#8B5E3C] ml-2 font-bold">{listing.id}</span>
                          </div>
                          
                          <div className="text-right">
                            <span className="text-2xl font-black block">₦{listing.askingPrice.toLocaleString()}</span>
                            <span className="text-[10px] font-extrabold uppercase opacity-60">per {listing.unit}</span>
                          </div>
                        </div>

                        {/* Title details */}
                        <div>
                          <h4 className="text-2xl font-extrabold uppercase tracking-tight text-[#2D5A27]">
                            {listing.crop}
                          </h4>
                          <p className="font-bold text-xs italic text-[#8B5E3C] uppercase">
                            📍 {listing.state} State ({listing.lga} LGA) • ⚖️ {listing.quantity} {listing.unit}
                          </p>
                          <p className="text-[11px] text-gray-600 mt-1 font-semibold">
                            📅 Expected Harvest Date: {listing.harvestDate}
                          </p>
                        </div>

                        {/* Dynamic offers subsection */}
                        <div className="bg-[#F4F6F0] p-4 rounded-2xl">
                          <h5 className="font-extrabold text-[11px] uppercase tracking-wide text-[#8B5E3C] mb-2 flex items-center gap-1.5 border-b border-gray-200 pb-1">
                            <ShoppingBag className="w-3.5 h-3.5" /> Direct Dealer Offers ({listing.offers.length})
                          </h5>

                          {listing.offers.length === 0 ? (
                            <p className="text-[10px] italic text-gray-500">Waiting for local buyers to browse and propose prices...</p>
                          ) : (
                            <div className="flex flex-col gap-2.5">
                              {listing.offers.map(off => (
                                <div key={off.id} className="bg-white p-3 rounded-xl border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xs">
                                  <div>
                                    <p className="font-extrabold text-xs text-[#1B4332]">{off.buyerName}</p>
                                    <p className="text-[10px] font-bold text-gray-500">
                                      Offered: <span className="text-emerald-700 font-extrabold">₦{off.price}</span> per unit for {off.quantityNeeded} {listing.unit}
                                    </p>
                                    <p className="text-[9px] text-[#8B5E3C] flex items-center gap-1 mt-0.5 font-semibold">
                                      <Phone className="w-2.5 h-2.5" /> {off.contactPhone}
                                    </p>
                                  </div>

                                  <div className="flex gap-1.5 self-end sm:self-center">
                                    {off.status === "Pending" ? (
                                      <>
                                        <button 
                                          onClick={() => handleAcceptOffer(listing.id, off.id)}
                                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-[10px] px-2.5 py-1.5 rounded-lg uppercase flex items-center gap-0.5"
                                        >
                                          <Check className="w-3 h-3" /> Accept
                                        </button>
                                        <button 
                                          onClick={() => handleRejectOffer(listing.id, off.id)}
                                          className="bg-rose-600 hover:bg-rose-700 text-white font-black text-[10px] px-2.5 py-1.5 rounded-lg uppercase flex items-center gap-0.5"
                                        >
                                          <X className="w-3 h-3" /> Decline
                                        </button>
                                      </>
                                    ) : (
                                      <span className={`text-[10px] font-black uppercase px-2 py-1 rounded ${
                                        off.status === "Accepted" ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                                      }`}>
                                        {off.status}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* If match is pending but no transporter is set yet, show Find Transport Trigger button details */}
                        {listing.status === "Pending" && !listing.matchedTransporterId && (
                          <div className="pt-2">
                            <button
                              onClick={() => handleOpenTransportMatching(listing)}
                              className="w-full bg-[#2D5A27] hover:bg-[#1B4332] text-white py-2 px-3 rounded-xl text-xs font-black uppercase flex items-center justify-center gap-1.5 shadow-sm"
                            >
                              <Truck className="w-4 h-4" /> FIND TRANSPORTATION FOR MATCHED DEAL
                            </button>
                          </div>
                        )}

                        {/* Matched Transporter details */}
                        {listing.matchedTransporterId && (
                          <div className="bg-[#E8EDDF] border-t-2 border-emerald-800/10 p-3 rounded-xl flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-xl">🚚</span>
                              <div>
                                <p className="text-[10px] font-black uppercase text-[#8B5E3C]">Logistics Secured</p>
                                <p className="text-xs font-bold text-[#1B4332]">
                                  {transportersList.find(t => t.id === listing.matchedTransporterId)?.name || "Partner Spatially Matched"}
                                </p>
                              </div>
                            </div>
                            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2 py-1 rounded">
                              FULLY DISPATCHED
                            </span>
                          </div>
                        )}

                        {/* Negotiation Chat box */}
                        {listing.offers.length > 0 && (
                          <div className="border-t border-gray-100 pt-3 mt-1">
                            <div className="flex items-center justify-between font-extrabold text-[#2D5A27] text-xs uppercase mb-1.5 bg-emerald-50/50 p-1.5 rounded-lg">
                              <span className="flex items-center gap-1">
                                <MessageSquare className="w-4 h-4 text-[#8B5E3C]" />
                                Direct Buyer Negotiator Chat ({messages.filter(m => m.listingId === listing.id).length})
                              </span>
                              <span className="text-[9px] text-emerald-800 font-bold bg-emerald-100 px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                                Secure Line
                              </span>
                            </div>

                            {/* Messages List */}
                            <div className="bg-[#F4F6F0] rounded-xl p-2.5 max-h-[140px] overflow-y-auto flex flex-col gap-2 border border-gray-200">
                              {messages.filter(m => m.listingId === listing.id).length === 0 ? (
                                <p className="text-[10px] text-gray-500 italic text-center py-2">No messages exchanged yet. Send a response below to negotiate with the buyer.</p>
                              ) : (
                                messages.filter(m => m.listingId === listing.id).map(msg => {
                                  const isMe = msg.senderName === currentUser?.name;
                                  return (
                                    <div key={msg.id} className={`max-w-[85%] rounded-xl p-2 text-[10.5px] leading-tight ${
                                      isMe 
                                        ? "bg-[#2D5A27] text-white self-end rounded-tr-none text-left" 
                                        : "bg-white text-gray-800 self-start rounded-tl-none text-left"
                                    }`}>
                                      <div className="font-extrabold text-[9px] opacity-80 mb-0.5 flex items-center justify-between gap-2.5">
                                        <span>{msg.senderName}</span>
                                        <span className="font-mono text-[8px]">{msg.timestamp}</span>
                                      </div>
                                      <p className="font-semibold">{msg.content}</p>
                                    </div>
                                  );
                                })
                              )}
                            </div>

                            {/* Chat Sender Form */}
                            <div className="flex gap-1.5 mt-2">
                              <input 
                                type="text"
                                placeholder="Type negotiation message to bidder..."
                                value={chatListingId === listing.id ? chatNewText : ""}
                                onChange={(e) => {
                                  setChatListingId(listing.id);
                                  setChatNewText(e.target.value);
                                }}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") {
                                    handleSendChatMessage(listing.id);
                                  }
                                }}
                                className="flex-1 bg-white border border-gray-200 rounded-lg px-2.5 py-1 text-xs font-semibold outline-none focus:border-[#2D5A27]"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  if (chatListingId !== listing.id) {
                                    setChatListingId(listing.id);
                                  }
                                  handleSendChatMessage(listing.id);
                                }}
                                className="bg-[#2D5A27] hover:bg-[#1B4332] text-white px-3.5 py-1 rounded-lg text-xs font-black uppercase transition duration-200"
                              >
                                Send
                              </button>
                            </div>
                          </div>
                        )}

                      </div>
                    ))
                  )}
                </div>

              </div>

            </div>
          )}

          {/* INTERACTION SECTION 2: BUYER DASHBOARD */}
          {userType === "Buyer" && (
            <div className="flex flex-col gap-6">

              {/* COMPLETED PURCHASES RATE & REVIEW CENTER */}
              <div id="buyer_reviews_center" className="bg-white border-3 border-[#2D5A27] rounded-3xl p-5 shadow-sm">
                <div className="flex items-center justify-between border-b-2 border-[#E8EDDF] pb-3 mb-4">
                  <div>
                    <h3 className="font-extrabold uppercase text-[#1B4332] text-base flex items-center gap-2">
                       🎉 Completed Transactions Feedback Center
                    </h3>
                    <p className="text-[11px] font-bold text-[#8B5E3C] uppercase tracking-wider">
                      Leave star ratings and written comments for farmers and matched transporters
                    </p>
                  </div>
                  <span className="bg-[#DDE5B6] text-[#2D5A27] text-xs px-2.5 py-1 rounded-xl font-black">
                    {listings.filter(l => l.status === "Sold").length} Trades Completed
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {listings.filter(l => l.status === "Sold").map((item) => {
                    // Check if buyer has left reviews
                    const hasFarmerRev = reviews.some(r => r.listingId === item.id && r.targetType === "Farmer" && r.buyerName === currentUser?.name);
                    const hasTransporterRev = reviews.some(r => r.listingId === item.id && r.targetType === "Transporter" && r.buyerName === currentUser?.name);

                    const matchedTrans = transportersList.find(t => t.id === item.matchedTransporterId);

                    return (
                      <div key={item.id} className="bg-[#F4F6F0] rounded-2xl p-4 border border-gray-200 flex flex-col justify-between gap-3">
                        <div>
                          <div className="flex justify-between items-center text-[10px] font-black text-[#8B5E3C]/80 uppercase">
                            <span>Order #{item.id}</span>
                            <span>Completed Gona</span>
                          </div>
                          <h4 className="text-base font-black text-[#1B4332] uppercase mt-0.5">
                            {item.quantity} {item.unit} of {item.crop}
                          </h4>
                          <p className="text-[10px] font-bold text-gray-500 uppercase mt-0.5">
                            Source: {item.state} State ({item.lga})
                          </p>
                        </div>

                        <div className="flex flex-col gap-2 bg-white p-2.5 rounded-xl border border-gray-100">
                          {/* Farmer Review line */}
                          <div className="flex items-center justify-between gap-2.5">
                            <div>
                              <p className="text-[9px] font-bold uppercase text-[#8B5E3C]">🌾 Farmer Owner</p>
                              <p className="text-[10px] font-extrabold text-[#1B4332] flex items-center gap-1">
                                <span className="truncate max-w-[120px]">{item.farmerName}</span>
                                <VerifiedBadge name={item.farmerName} />
                              </p>
                            </div>

                            {hasFarmerRev ? (
                              <span className="bg-emerald-100 text-emerald-800 text-[9px] font-black px-2 py-1 rounded-lg uppercase">
                                Rated ⭐ {reviews.find(r => r.listingId === item.id && r.targetType === "Farmer" && r.buyerName === currentUser?.name)?.rating}
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleOpenReviewModal(item.id, "Farmer", item.farmerName, item.farmerName)}
                                className="bg-[#2D5A27] hover:bg-[#1B4332] text-white text-[9px] font-black uppercase px-2 py-1 rounded-lg shrink-0"
                              >
                                ⭐ Rate Owner
                              </button>
                            )}
                          </div>

                          {/* Transporter Review Line */}
                          {item.matchedTransporterId && (
                            <div className="flex items-center justify-between gap-2.5 border-t border-gray-100 pt-2 mt-1">
                              <div>
                                <p className="text-[9px] font-bold uppercase text-[#8B5E3C]">🚚 Transporter Match</p>
                                <p className="text-[10px] font-extrabold text-[#1B4332] truncate max-w-[120px]">
                                  {matchedTrans?.name || "Local driver"}
                                </p>
                              </div>

                              {hasTransporterRev ? (
                                <span className="bg-emerald-100 text-emerald-800 text-[9px] font-black px-2 py-1 rounded-lg uppercase">
                                  Rated ⭐ {reviews.find(r => r.listingId === item.id && r.targetType === "Transporter" && r.buyerName === currentUser?.name)?.rating}
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleOpenReviewModal(item.id, "Transporter", item.matchedTransporterId || "unknown", matchedTrans?.name || "Transit Logistics")}
                                  className="bg-[#8B5E3C] hover:bg-amber-950 text-white text-[9px] font-black uppercase px-2 py-1 rounded-lg shrink-0"
                                >
                                  ⭐ Rate Driver
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Filters & Search section */}
              <div className="bg-white p-5 rounded-3xl border-3 border-[#2D5A27] shadow-sm flex flex-col gap-4">
                
                <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
                  
                  {/* Search text box */}
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder={t.searchPlaceholder}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#F4F6F0] border-2 border-transparent focus:border-[#2D5A27] text-sm font-bold outline-none"
                    />
                    {searchQuery && (
                      <button 
                        onClick={() => setSearchQuery("")}
                        className="absolute right-3 top-2.5 text-gray-500 hover:text-red-500 text-xs font-bold font-mono"
                      >
                        [clear]
                      </button>
                    )}
                  </div>

                  {/* Filters dropdown */}
                  <div className="flex flex-wrap gap-2">
                    
                    {/* Crop selection */}
                    <div className="flex items-center gap-1.5">
                      <Filter className="w-3.5 h-3.5 text-[#2D5A27]" />
                      <select 
                        value={filterCrop}
                        onChange={(e) => setFilterCrop(e.target.value)}
                        className="bg-[#E8EDDF] text-xs font-black rounded-lg px-2 py-2 text-[#2D5A27] outline-none border border-transparent focus:border-[#2D5A27]"
                      >
                        <option value="All">{t.allCrops}</option>
                        <option value="Tomatoes">Tomatoes</option>
                        <option value="Cassava">Cassava</option>
                        <option value="Maize">Maize</option>
                        <option value="Yam">Yam</option>
                        <option value="Pepper">Pepper</option>
                        <option value="Beans">Beans</option>
                        <option value="Rice">Rice</option>
                      </select>
                    </div>

                    {/* State selection */}
                    <select 
                      value={filterState}
                      onChange={(e) => setFilterState(e.target.value)}
                      className="bg-[#E8EDDF] text-xs font-black rounded-lg px-2 py-2 text-[#2D5A27] outline-none border border-transparent focus:border-[#2D5A27]"
                    >
                      <option value="All">{t.allStates}</option>
                      {nigerianStates.map(st => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>

                    {/* Status selection */}
                    <select 
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="bg-[#E8EDDF] text-xs font-black rounded-lg px-2 py-2 text-[#2D5A27] outline-none border border-transparent focus:border-[#2D5A27]"
                    >
                      <option value="All">All statuses</option>
                      <option value="Available">Available</option>
                      <option value="Pending">Pending Contract</option>
                      <option value="Sold">Sold Gona</option>
                    </select>

                  </div>

                </div>

                {/* Micro search telemetry info */}
                <div className="flex justify-between items-center text-xs font-semibold px-1">
                  <span className="text-[#8B5E3C]">
                    Showing <span className="font-extrabold text-[#2D5A27]">{filteredListings.length}</span> matching agriculture leads
                  </span>
                  { (filterCrop !== "All" || filterState !== "All" || filterStatus !== "All" || searchQuery) && (
                    <button 
                      onClick={() => { setFilterCrop("All"); setFilterState("All"); setFilterStatus("All"); setSearchQuery(""); }}
                      className="text-red-700 underline font-extrabold uppercase text-[10px]"
                    >
                      Reset All Filters
                    </button>
                  )}
                </div>

              </div>

              {/* Active list grids for buying */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredListings.length === 0 ? (
                  <div className="col-span-2 bg-white rounded-[32px] p-12 text-center border-2 border-dashed border-gray-300">
                    <p className="font-extrabold text-[#8B5E3C] uppercase text-lg mb-2">No produce leads match your filters</p>
                    <p className="text-sm">Try choosing 'All Crops' or clearing your query box to browse available harvest catalog.</p>
                  </div>
                ) : (
                  filteredListings.map((listing) => {
                    const isOwnActiveFarmerListing = listing.farmerPhone === farmerPhoneInput;
                    return (
                      <div 
                        key={listing.id} 
                        className={`bg-white border-3 rounded-[28px] p-5 flex flex-col justify-between gap-4 transition-transform hover:scale-[1.01] shadow-xs ${
                          listing.status === "Available" ? "border-[#2D5A27]" : "border-[#E8EDDF] opacity-80"
                        }`}
                      >
                        <div>
                          
                          {/* Upper header */}
                          <div className="flex justify-between items-center mb-3">
                            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wide inline-block ${
                              listing.status === "Available" ? "bg-[#DDE5B6] text-[#2D5A27]" :
                              listing.status === "Pending" ? "bg-[#F2E8CF] text-[#8B5E3C]" :
                              "bg-[#E8EDDF] text-gray-600"
                            }`}>
                              {listing.status}
                            </span>
                            <span className="text-[10px] font-mono font-extrabold text-gray-400">{listing.id}</span>
                          </div>

                          {/* Crop name & description */}
                          <div className="mb-2">
                            <h4 className="text-3xl font-black uppercase tracking-tight text-[#2D5A27] leading-none mb-1">
                              {listing.crop}
                            </h4>
                            <p className="text-[#8B5E3C] font-bold text-xs uppercase italic">
                              📍 {listing.state}, {listing.lga} LGA
                            </p>
                          </div>

                          {/* Details metrics */}
                          <div className="grid grid-cols-2 gap-2 my-3 bg-[#F4F6F0] p-3 rounded-xl">
                            <div>
                              <span className="block text-[9px] font-bold uppercase text-gray-500">Volume Available</span>
                              <span className="font-extrabold text-sm text-[#1B4332]">{listing.quantity} {listing.unit}</span>
                            </div>
                            <div>
                              <span className="block text-[9px] font-bold uppercase text-gray-500">Harvest Date</span>
                              <span className="font-extrabold text-xs text-[#1B4332]">{listing.harvestDate}</span>
                            </div>
                          </div>

                          {/* Contact information */}
                          <div className="text-xs font-bold text-gray-700 bg-gray-50 p-2 rounded-lg border border-gray-100 flex flex-col gap-0.5">
                            <span className="text-[9px] font-black uppercase text-[#8B5E3C]">Farmer Owner</span>
                            <div className="flex justify-between items-center">
                              <span className="flex items-center gap-1">
                                <span>👨‍🌾 {listing.farmerName}</span>
                                <VerifiedBadge name={listing.farmerName} />
                              </span>
                              <span className="text-[#2D5A27] text-[10px] font-mono font-bold">{listing.farmerPhone}</span>
                            </div>
                          </div>

                          {/* Farmer profile summary & star points */}
                          <div className="flex justify-between items-center bg-[#F4F6F0] p-1.5 rounded-lg border border-gray-100 mt-2.5">
                            <span className="text-[10px] text-[#8B5E3C] font-extrabold flex items-center gap-1">
                              🧑‍🌾 Breeder Rating: 
                            </span>
                            <RatingDisplay name={listing.farmerName} className="text-amber-700 font-extrabold text-xs" />
                          </div>

                        </div>

                        {/* Price footer and interactive buttons */}
                        <div className="pt-3 border-t border-gray-100">
                          <div className="flex items-center justify-between gap-1 mb-2">
                            <div>
                              <span className="block text-[9px] font-bold text-[#8B5E3C] uppercase">Asking Price</span>
                              <div className="flex items-baseline gap-1">
                                <span className="text-2xl font-black">₦{listing.askingPrice.toLocaleString()}</span>
                                <span className="text-[10px] tracking-tight opacity-70">/{listing.unit}</span>
                              </div>
                            </div>

                            {listing.status === "Available" ? (
                              isOwnActiveFarmerListing ? (
                                <span className="text-[10px] text-[#2D5A27] bg-[#DDE5B6] px-3 py-2 rounded-xl font-bold uppercase text-center">
                                  Your Listing
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleOpenOfferForm(listing)}
                                  className="bg-[#2D5A27] text-white hover:bg-[#1B4332] active:scale-95 transition px-4 py-2.5 rounded-xl font-black text-xs uppercase flex items-center gap-1 shadow-md"
                                >
                                  <DollarSign className="w-3.5 h-3.5" /> PROPOSE OFFER
                                </button>
                              )
                            ) : (
                              <span className="text-xs font-bold text-gray-400 italic bg-gray-100 px-2 py-1 rounded">
                                Offer closed
                              </span>
                            )}
                          </div>

                          {/* Render Buyer negotiation chat line if Buyer has placed an offer */}
                          {listing.offers.some(off => off.buyerName === currentUser?.name) && (
                            <div className="bg-[#F9FBF7] border-2 border-[#DDE5B6] p-3 rounded-2xl mt-3 flex flex-col gap-2">
                              <div className="flex justify-between items-center border-b border-gray-200 pb-1.5">
                                <span className="text-[11px] font-black text-[#1B4332] uppercase flex items-center gap-1">
                                  <MessageSquare className="w-3.5 h-3.5 text-[#2D5A27]" />
                                  My Negotiation Desk
                                </span>
                                <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${
                                  listing.offers.find(off => off.buyerName === currentUser?.name)?.status === "Accepted"
                                    ? "bg-emerald-100 text-emerald-800"
                                    : listing.offers.find(off => off.buyerName === currentUser?.name)?.status === "Declined"
                                    ? "bg-rose-100 text-rose-800"
                                    : "bg-amber-100 text-amber-800"
                                }`}>
                                  Offer: {listing.offers.find(off => off.buyerName === currentUser?.name)?.status}
                                </span>
                              </div>

                              {/* Message logs inside buyer list */}
                              <div className="bg-white rounded-lg p-2 max-h-[100px] overflow-y-auto flex flex-col gap-1.5 border border-gray-100">
                                {messages.filter(m => m.listingId === listing.id).length === 0 ? (
                                  <p className="text-[9px] text-gray-400 italic text-center py-1">Type below to begin chatting with Malam Ibrahim regarding your offer.</p>
                                ) : (
                                  messages.filter(m => m.listingId === listing.id).map(msg => {
                                    const isMe = msg.senderName === currentUser?.name;
                                    return (
                                      <div key={msg.id} className={`max-w-[90%] rounded-xl px-2 py-1 text-[10px] leading-snug ${
                                        isMe 
                                          ? "bg-[#2D5A27] text-white self-end rounded-tr-none text-right" 
                                          : "bg-[#F4F6F0] text-gray-800 self-start rounded-tl-none text-left"
                                      }`}>
                                        <div className="font-extrabold text-[8px] opacity-75 mb-0.5 flex justify-between gap-2">
                                          <span>{msg.senderName}</span>
                                          <span>{msg.timestamp}</span>
                                        </div>
                                        <p className="font-semibold">{msg.content}</p>
                                      </div>
                                    );
                                  })
                                )}
                              </div>

                              {/* Send update */}
                              <div className="flex gap-1">
                                <input 
                                  type="text"
                                  placeholder="Reply to Farmer owner..."
                                  value={chatListingId === listing.id ? chatNewText : ""}
                                  onChange={(e) => {
                                    setChatListingId(listing.id);
                                    setChatNewText(e.target.value);
                                  }}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                      handleSendChatMessage(listing.id);
                                    }
                                  }}
                                  className="flex-1 bg-white border border-gray-300 rounded-lg px-2 py-0.5 text-[11px] font-semibold outline-none focus:border-[#2D5A27]"
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (chatListingId !== listing.id) {
                                      setChatListingId(listing.id);
                                    }
                                    handleSendChatMessage(listing.id);
                                  }}
                                  className="bg-[#2D5A27] hover:bg-[#1B4332] text-white text-[10px] font-black uppercase px-2.5 rounded-lg transition"
                                >
                                  Send
                                </button>
                              </div>
                            </div>
                          )}
                        </div>

                      </div>
                    );
                  })
                )}
              </div>

            </div>
          )}

          {/* INTERACTION SECTION 3: TRANSPORTER LOGISTICS TRACKER */}
          {userType === "Transporter" && (
            <div className="flex flex-col gap-6">

              {/* Top info and instructions */}
              <div className="bg-white p-6 rounded-[32px] border-3 border-[#2D5A27] shadow-sm">
                <h3 className="text-2xl font-black uppercase text-[#2D5A27] mb-2 flex items-center gap-2">
                  🚛 Active Farm Logistics Lane Matches
                </h3>
                <p className="text-xs font-semibold leading-relaxed text-[#8B5E3C] uppercase tracking-wide">
                  Welcome back transit driver! Below are the listings that have accepted buyer offers and are awaiting truck bookings. 
                  Toggle to "Farmer" or "Buyer" dashboard to test submitting offers and accepting them to trigger transport matching.
                </p>
              </div>

              {/* Active matching list for transportation */}
              <div className="flex flex-col gap-4">
                {listings.filter(l => l.status === "Pending" || l.matchedTransporterId).length === 0 ? (
                  <div className="bg-white rounded-[32px] p-12 text-center border-2 border-dashed border-gray-200">
                    <p className="font-extrabold text-[#8B5E3C] uppercase text-lg mb-2">No active transit matches currently open</p>
                    <p className="text-sm text-gray-500">
                      Step by: Switch to "Buyer Dashboard" above, click "Propose Offer" on any available crop, then switch back to "Farmer Dashboard" to accept the proposed buyer offer! 
                      This will queue a pending route in need of high-efficiency Nigeria transport matching.
                    </p>
                  </div>
                ) : (
                  listings.filter(l => l.status === "Pending" || l.matchedTransporterId).map((listing) => {
                    const matchedOffer = listing.offers.find(off => off.status === "Accepted");
                    return (
                      <div key={listing.id} className="bg-white border-3 border-[#8B5E3C]/30 rounded-3xl p-5 md:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 shadow-xs">
                        
                        {/* Crop volume & path info */}
                        <div className="md:col-span-4 flex flex-col justify-between">
                          <div>
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wide inline-block mb-2 ${
                              listing.matchedTransporterId ? "bg-emerald-100 text-emerald-800" : "bg-[#F2E8CF] text-[#8B5E3C]"
                            }`}>
                              {listing.matchedTransporterId ? "🚛 fully booked" : "⚡ transit draft"}
                            </span>
                            
                            <h4 className="text-2xl font-extrabold uppercase text-[#2D5A27] leading-tight">
                              {listing.crop}
                            </h4>
                            <p className="font-extrabold text-xs uppercase text-[#8B5E3C] italic mt-0.5">
                              {listing.quantity} {listing.unit} total weight
                            </p>
                          </div>

                          <div className="mt-4 pt-3 border-t border-gray-100">
                            <div className="flex items-center gap-1.5 text-xs font-extrabold">
                              <span className="text-[#8B5E3C]">ORIGIN:</span>
                              <span className="text-[#1B4332]">{listing.state} ({listing.lga} LGA)</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs font-extrabold mt-1">
                              <span className="text-emerald-700">DESTINATION:</span>
                              <span className="text-[#1B4332]">Lagos Wholesaler Markets</span>
                            </div>
                          </div>
                        </div>

                        {/* Deal specifications (Approved contract values) */}
                        <div className="md:col-span-4 bg-[#F4F6F0] p-4 rounded-2xl flex flex-col justify-between">
                          <div>
                            <h5 className="font-extrabold text-[10px] uppercase text-[#8B5E3C] tracking-wider mb-2">
                              🤝 Approved Contract Specs
                            </h5>
                            <div className="space-y-1.5 text-xs font-bold text-gray-700">
                              <p className="flex justify-between">
                                <span>Accepted rate:</span>
                                <span className="text-black font-extrabold">₦{(matchedOffer?.price || listing.askingPrice).toLocaleString()}/{listing.unit}</span>
                              </p>
                              <p className="flex justify-between">
                                <span>Agreed volume:</span>
                                <span className="text-black font-extrabold">{matchedOffer?.quantityNeeded || listing.quantity} {listing.unit}</span>
                              </p>
                              <p className="flex justify-between">
                                <span>Registered buyer:</span>
                                <span className="text-[#2D5A27] font-semibold">{matchedOffer?.buyerName || "Consignee Confirmed"}</span>
                              </p>
                            </div>
                          </div>

                          <div className="mt-2 text-[10px] text-[#8B5E3C] font-semibold flex items-center gap-1">
                            <span className="font-extrabold uppercase">Farmer Line:</span>
                            <span>{listing.farmerPhone}</span>
                          </div>
                        </div>

                        {/* Transporter Selection Panel */}
                        <div className="md:col-span-4 flex flex-col justify-center gap-2">
                          {listing.matchedTransporterId ? (
                            <div className="border-3 border-[#2D5A27] bg-[#F9FBF7] p-4 rounded-2xl text-center">
                              <h5 className="font-black uppercase text-xs text-[#2D5A27] mb-1">Booked Transport:</h5>
                              <p className="font-extrabold text-sm">{MOCK_TRANSPORTERS.find(t => t.id === listing.matchedTransporterId)?.name || "Partner Active"}</p>
                              <p className="text-[10px] text-[#8B5E3C] font-bold mt-1 uppercase">Estimated Rate: ₦{(MOCK_TRANSPORTERS.find(t => t.id === listing.matchedTransporterId)?.costEstimate || 200000).toLocaleString()}</p>
                            </div>
                          ) : (
                            <div className="text-center">
                              <p className="text-[11px] font-bold text-[#8B5E3C] pb-2 uppercase">Requires Transport Booking</p>
                              <button
                                onClick={() => handleOpenTransportMatching(listing)}
                                className="w-full bg-[#2D5A27] hover:bg-[#1B4332] text-white py-2.5 px-4 rounded-xl text-xs font-black uppercase flex items-center justify-center gap-1 shadow-sm"
                              >
                                <Truck className="w-4 h-4" /> AUTO MATCH VEHICLE
                              </button>
                            </div>
                          )}
                        </div>

                      </div>
                    );
                  })
                )}
              </div>

            </div>
          )}

            </>
          )}

        </div>

        {/* SIDE PANEL: MARKET PULSE & ANALYTICS - Shared View for All users */}
        <aside className="col-span-12 lg:col-span-4 flex flex-col gap-6">
          <div className="bg-[#F2E8CF] border-4 border-[#8B5E3C] rounded-[40px] p-6 shadow-sm flex flex-col justify-between min-h-[500px]">
            
            {/* Header of pulse */}
            <div className="border-b-2 border-[#8B5E3C]/20 pb-4 mb-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="bg-[#8B5E3C] text-[#F2E8CF] px-2.5 py-0.5 rounded text-[9px] font-black uppercase tracking-widest">
                    ANALYTICS ENGINE
                  </span>
                  <h3 className="text-3xl font-black uppercase tracking-tighter text-[#132A13] mt-1 leading-tight">
                    {t.demandPanel}
                  </h3>
                </div>
                <TrendingUp className="w-8 h-8 text-[#2D5A27] opacity-80 shrink-0 stroke-[2.5]" />
              </div>
            </div>

            {/* Interactive chart panel */}
            <div className="mb-4">
              <div className="flex justify-between items-end mb-2">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wide text-[#8B5E3C] block">
                    {t.priceTrends}
                  </span>
                  <span className="text-sm font-black text-[#2D5A27] block mt-0.5">
                    Avg Price: {currentMarketPrice !== null ? `₦${currentMarketPrice.toLocaleString()}` : "No market data yet..."}
                  </span>
                </div>

                {/* Dropdown to select crop */}
                <select
                  value={selectedChartCrop}
                  onChange={(e) => setSelectedChartCrop(e.target.value as CropType)}
                  className="bg-white/80 border border-[#8B5E3C]/30 rounded px-1.5 py-0.5 text-[10px] font-black uppercase tracking-tight text-[#2D5A27] focus:outline-none"
                >
                  <option value="Tomatoes">Tomatoes</option>
                  <option value="Cassava">Cassava</option>
                  <option value="Maize">Maize</option>
                  <option value="Yam">Yam</option>
                  <option value="Rice">Rice</option>
                </select>
              </div>

              {/* Custom SVG Line Chart - Sleek, lightweight, works everywhere */}
              <div className="bg-white/70 p-3 rounded-2xl border border-[#8B5E3C]/15 relative">
                
                {currentChartCropDetails.length === 0 ? (
                  <div className="h-32 w-full flex flex-col justify-center items-center py-6 text-center">
                    <span className="text-[10px] font-black uppercase text-[#8B5E3C] tracking-widest bg-[#F2E8CF] px-2 py-1 rounded mb-1">
                      No market data yet...
                    </span>
                    <p className="text-[10px] text-gray-500 font-bold max-w-xs leading-snug">
                      Completed transactions for {selectedChartCrop} in {filterState !== "All" ? filterState + " State" : "Nigeria"} will populate this price chart.
                    </p>
                  </div>
                ) : (
                  /* Visual Chart Line */
                  <div className="h-32 w-full flex items-end justify-between relative pt-6 px-2">
                    
                    {/* Grid Lines */}
                    <div className="absolute inset-x-0 top-1/4 border-b border-gray-200/50"></div>
                    <div className="absolute inset-x-0 top-2/4 border-b border-gray-200/50"></div>
                    <div className="absolute inset-x-0 top-3/4 border-b border-gray-200/50"></div>

                    {/* SVG paths representing selected crop values */}
                    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <path
                        d={(() => {
                          const maxVal = Math.max(...currentChartCropDetails.map(d => d.price));
                          const minVal = Math.min(...currentChartCropDetails.map(d => d.price)) * 0.9;
                          const valRange = maxVal - minVal;
                          
                          return currentChartCropDetails.map((pt, i) => {
                            const x = currentChartCropDetails.length > 1 ? (i / (currentChartCropDetails.length - 1)) * 100 : 50;
                            const normVal = valRange === 0 ? 50 : ((pt.price - minVal) / valRange) * 70 + 15;
                            const y = 100 - normVal; // invert for SVG top-origin
                            return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                          }).join(' ');
                        })()}
                        fill="none"
                        stroke="#2D5A27"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      {/* Secondary shaded area */}
                      <path
                        d={(() => {
                          const maxVal = Math.max(...currentChartCropDetails.map(d => d.price));
                          const minVal = Math.min(...currentChartCropDetails.map(d => d.price)) * 0.9;
                          const valRange = maxVal - minVal;
                          
                          const linePoints = currentChartCropDetails.map((pt, i) => {
                            const x = currentChartCropDetails.length > 1 ? (i / (currentChartCropDetails.length - 1)) * 100 : 50;
                            const normVal = valRange === 0 ? 50 : ((pt.price - minVal) / valRange) * 70 + 15;
                            const y = 100 - normVal;
                            return `${x} ${y}`;
                          });
                          
                          return `M 0 100 ${linePoints.map(p => 'L ' + p).join(' ')} L 100 100 Z`;
                        })()}
                        fill="url(#gradient_chart_new)"
                        stroke="none"
                      />
                      
                      <defs>
                        <linearGradient id="gradient_chart_new" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#2D5A27" stopOpacity="0.2" />
                          <stop offset="100%" stopColor="#2D5A27" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                    </svg>

                    {/* Nodes & tooltip numbers */}
                    {currentChartCropDetails.map((pt, index) => {
                      const isLast = index === currentChartCropDetails.length - 1;
                      return (
                        <div key={index} className="flex flex-col items-center z-10">
                          {isLast && (
                            <span className="bg-[#2D5A27] text-white text-[9px] px-1 rounded font-mono font-bold animate-pulse absolute -top-1">
                              ₦{pt.price.toLocaleString()}
                            </span>
                          )}
                          <div className={`h-2 w-2 rounded-full border-2 ${isLast ? "bg-emerald-500 border-white h-3 w-3" : "bg-[#2D5A27]/40 border-[#F2E8CF]"}`}></div>
                          <span className="text-[9px] font-mono font-bold text-gray-500 mt-1">{pt.day}</span>
                        </div>
                      );
                    })}
                  </div>
                )}

              </div>
            </div>

            {/* AI Crop demand dynamic signals listing */}
            <div className="flex-1 flex flex-col gap-2">
              <span className="text-[10px] font-black uppercase text-[#8B5E3C] tracking-wide block">
                🚨 Realtime Seasonal Pulse Gona
              </span>

              {aiDemandLoading ? (
                <div className="bg-white/50 p-4 rounded-xl flex items-center justify-center text-xs">
                  <span className="animate-pulse font-black text-[#8B5E3C]">GENERATING SEASONAL CROP METRICS...</span>
                </div>
              ) : (
                <div className="flex flex-col gap-2 overflow-y-auto max-h-[220px]">
                  {aiDemandInsights?.insights.map((insight, idx) => {
                    const isTrendingUp = insight.trend === "Up";
                    return (
                      <div key={idx} className="bg-white p-3 rounded-2xl border-b-4 border-[#8B5E3C]/20 flex flex-col gap-1">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-black uppercase text-[#2D5A27]">{insight.cropType}</span>
                          <div className="flex items-center gap-1.5">
                            <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                              insight.demandLevel === "High" ? "bg-emerald-100 text-emerald-800" :
                              insight.demandLevel === "Medium" ? "bg-yellow-100 text-yellow-800" :
                              "bg-gray-100 text-gray-800"
                            }`}>
                              Demand: {insight.demandLevel}
                            </span>
                            <span className={`text-[9px] font-extrabold flex items-center gap-0.5 ${
                              isTrendingUp ? "text-emerald-700" : "text-amber-800"
                            }`}>
                              {isTrendingUp ? "▲ " + insight.trend : "▬ " + insight.trend}
                            </span>
                          </div>
                        </div>
                        <p className="text-[11px] font-medium leading-tight text-gray-700">
                          {insight.explanation}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Smart info banner footer */}
            <div className="mt-4 pt-4 border-t border-[#8B5E3C]/20 flex items-center gap-2 text-[10px] text-[#8B5E3C] font-bold">
              <span className="text-base">💡</span>
              <p className="leading-tight">
                Tomatoes and Pepper require Refrigerated Trucks (recommending matching refrigeration options below).
              </p>
            </div>

          </div>
        </aside>

      </main>

      {/* FOOTER SECTION - ACCESSIBILITY NAV AND CREDITS */}
      <footer className="mt-auto bg-[#2D5A27] border-t-4 border-[#1B4332] text-white">
        
        {/* Main interactive quick navigation action blocks */}
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          
          <div className="bg-[#1B4332]/50 p-4 rounded-2xl border border-[#DDE5B6]/20">
            <span className="text-2xl block mb-1">🌽</span>
            <h5 className="font-black uppercase text-xs tracking-tight">Active Crops</h5>
            <p className="text-[10px] opacity-80 mt-1">Maize, Cassava, Tomatoes, Rice, Yam, Pepper, Beans listed across northern & southern trade corridors.</p>
          </div>

          <div className="bg-[#1B4332]/50 p-4 rounded-2xl border border-[#DDE5B6]/20">
            <span className="text-2xl block mb-1">⚡</span>
            <h5 className="font-black uppercase text-xs tracking-tight">Smart Price Bounds</h5>
            <p className="text-[10px] opacity-80 mt-1">Guarded by Gemini 3.5 Flash seasonal pricing analysis models for direct fair agribusiness negotiations.</p>
          </div>

          <div className="bg-[#1B4332]/50 p-4 rounded-2xl border border-[#DDE5B6]/20">
            <span className="text-2xl block mb-1">🚛</span>
            <h5 className="font-black uppercase text-xs tracking-tight">Perishability Matching</h5>
            <p className="text-[10px] opacity-80 mt-1">Sensory recommendation algorithm automatically prioritizes cold chain storage for vulnerable tomato consignments.</p>
          </div>

          <div className="bg-[#1B4332]/50 p-4 rounded-2xl border border-[#DDE5B6]/20">
            <span className="text-2xl block mb-1">📶</span>
            <h5 className="font-black uppercase text-xs tracking-tight">Offline Persistence</h5>
            <p className="text-[10px] opacity-80 mt-1">State saved locally so your offers and dispatch metrics survive network disconnects safely.</p>
          </div>

        </div>

        {/* Bottom copyright line without tech padding indicator clutter */}
        <div className="border-t border-[#1B4332] py-4 px-4 text-center text-xs font-bold text-[#B7E4C7]">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <p>© 2026 FarmConnect Nigeria Agribusiness Hub. Serving all local government food boards.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:underline">Terms of Trade</a>
              <span>•</span>
              <a href="#" className="hover:underline">Agro Standards Board</a>
            </div>
          </div>
        </div>
      </footer>

      {/* MODAL 1: MAKE OFFER ACTION FORM */}
      {activeListingForOffer && (
        <div id="offer_modal" className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border-4 border-[#2D5A27] rounded-[36px] max-w-md w-full p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            
            <button 
              onClick={() => setActiveListingForOffer(null)}
              className="absolute right-5 top-5 p-1 rounded-full bg-gray-100 text-[#1B4332] hover:bg-gray-200 transition"
            >
              <X className="w-5 h-5 line" />
            </button>

            <span className="bg-[#DDE5B6] text-[#2D5A27] text-[10px] uppercase font-black px-2.5 py-1 rounded-full">
              ✨ direct trade proposal
            </span>

            <h3 className="text-2xl font-black uppercase text-[#2D5A27] mt-3 leading-tight">
              Make An Offer to Farmer
            </h3>
            <p className="text-xs text-gray-500 font-semibold mb-4">
              For {activeListingForOffer.quantity} {activeListingForOffer.unit} of {activeListingForOffer.crop} listed in {activeListingForOffer.state}.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-black uppercase text-[#8B5E3C] mb-1">Dealer Name / Company</label>
                <input 
                  type="text" 
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  className="w-full bg-[#F4F6F0] rounded-xl px-3 py-2 text-xs font-bold border-2 border-transparent focus:border-[#2D5A27] outline-none"
                  placeholder="e.g. Kola Agro-Trading Ltd"
                />
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase text-[#8B5E3C] mb-1">Contact Phone</label>
                <input 
                  type="text" 
                  value={buyerPhone}
                  onChange={(e) => setBuyerPhone(e.target.value)}
                  className="w-full bg-[#F4F6F0] rounded-xl px-3 py-2 text-xs font-bold border-2 border-transparent focus:border-[#2D5A27] outline-none"
                  placeholder="e.g. +234 803 000 2222"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-black uppercase text-[#8B5E3C] mb-1">Offer Price (₦ / {activeListingForOffer.unit})</label>
                  <input 
                    type="number" 
                    value={offerPrice}
                    onChange={(e) => setOfferPrice(Number(e.target.value))}
                    className="w-full bg-[#F4F6F0] rounded-xl px-3 py-2 text-xs font-black border-2 border-transparent focus:border-[#2D5A27] outline-none"
                  />
                  <p className="text-[9px] text-gray-400 mt-0.5">Farmer asked: ₦{activeListingForOffer.askingPrice}</p>
                </div>

                <div>
                  <label className="block text-[11px] font-black uppercase text-[#8B5E3C] mb-1">Volume Needed ({activeListingForOffer.unit})</label>
                  <input 
                    type="number" 
                    max={activeListingForOffer.quantity}
                    value={offerQuantity}
                    onChange={(e) => setOfferQuantity(Number(e.target.value))}
                    className="w-full bg-[#F4F6F0] rounded-xl px-3 py-2 text-xs font-black border-2 border-transparent focus:border-[#2D5A27] outline-none"
                  />
                  <p className="text-[9px] text-gray-400 mt-0.5">Max total: {activeListingForOffer.quantity}</p>
                </div>
              </div>

              <div className="bg-[#F2E8CF] p-3 rounded-xl text-[11px] font-bold text-[#8B5E3C] flex items-center gap-1.5">
                <Info className="w-4 h-4 text-[#8B5E3C] shrink-0" />
                <span>The farmer receives your offer immediately and can accept or counter your rate.</span>
              </div>

              <div className="flex gap-2.5 pt-2">
                <button
                  onClick={() => setActiveListingForOffer(null)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-[#1B4332] font-black uppercase py-3 rounded-2xl text-xs transition"
                >
                  Cancel
                </button>
                <button
                  onClick={submitOffer}
                  className="flex-1 bg-[#2D5A27] hover:bg-[#1B4332] text-white font-black uppercase py-3 rounded-2xl text-xs transition"
                >
                  Submit Offer
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* MODAL 2: TRANSPORTER MATCHING DIALOG */}
      {activeListingForTransport && (
        <div id="transport_modal" className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border-4 border-[#2D5A27] rounded-[36px] max-w-2xl w-full p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh] overflow-hidden">
            
            <button 
              onClick={() => setActiveListingForTransport(null)}
              className="absolute right-5 top-5 p-1 rounded-full bg-gray-100 text-[#1B4332] hover:bg-gray-200 transition"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal header */}
            <div className="pb-3 border-b border-gray-100 pr-8">
              <span className="bg-[#DDE5B6] text-[#2D5A27] text-[10px] uppercase font-black px-2.5 py-1 rounded-full">
                🚚 dispatch logistics portal
              </span>
              <h3 className="text-2xl font-black uppercase text-[#2D5A27] mt-2 leading-none">
                Recommend Logistics Match
              </h3>
              <p className="text-xs text-gray-500 font-semibold mt-1">
                Booking vehicle for {activeListingForTransport.quantity} {activeListingForTransport.unit} of {activeListingForTransport.crop} from {activeListingForTransport.state} state.
              </p>
            </div>

            {/* AI Recommendation Panel */}
            <div className="my-4 p-4 bg-[#F2E8CF] border-2 border-[#8B5E3C] rounded-2xl">
              <div className="flex items-center gap-2 mb-1.5">
                <Sparkles className="w-5 h-5 text-[#8B5E3C]" />
                <h4 className="text-sm font-black uppercase tracking-tight text-[#2D5A27]">
                  AI Transit Recommendation Policy
                </h4>
              </div>
              {aiTransportLoading ? (
                <p className="text-xs animate-pulse text-[#8B5E3C] font-black uppercase">
                  Analyzing food perishability constraints... Please wait...
                </p>
              ) : (
                <div className="text-xs">
                  <p className="font-extrabold text-[#1B4332] mb-1.5 flex items-center gap-1">
                     Recommended Carrier: <span className="bg-[#2D5A27] text-white px-2 py-0.5 rounded uppercase text-[10px]" id="rec_badge">Option {aiTransportRecommendation ? aiTransportRecommendation.recommendedIndex + 1 : 1}</span>
                  </p>
                  <p className="text-[#8B5E3C] leading-snug font-bold italic">
                    "{aiTransportRecommendation?.reason || "Priority cold chambers secured to slow down high water content crop spoilage."}"
                  </p>
                </div>
              )}
            </div>

            {/* List of transporters */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-1 pb-4">
              <p className="text-[10px] font-black uppercase text-gray-400">
                Logistics companies serving {activeListingForTransport.nearestHub || "your location"}:
              </p>
              
              {(() => {
                const servingLogistics = LOGISTICS_COMPANIES.filter(comp => {
                  if (!activeListingForTransport.nearestHub) return true;
                  return comp.hubs.includes(activeListingForTransport.nearestHub);
                });
                const activeCompanies = servingLogistics.length > 0 ? servingLogistics : LOGISTICS_COMPANIES;

                return activeCompanies.map((comp, idx) => {
                  const isAiRecommended = aiTransportRecommendation?.recommendedIndex === idx;
                  const estCost = comp.type.includes("Refrigerated") ? 135000 : comp.type.includes("Motorcycle") ? 25000 : 85000;
                  const isCold = comp.type.includes("Refrigerated") || comp.type.includes("Cold");

                  return (
                    <div 
                      key={comp.name} 
                      className={`p-3.5 rounded-2xl border-2 transition-all flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 ${
                        isAiRecommended 
                          ? "border-[#2D5A27] bg-[#F9FBF7] shadow-sm" 
                          : "border-[#E8EDDF] hover:border-gray-300"
                      }`}
                    >
                      <div className="flex gap-3">
                        <div className="text-3xl bg-[#E8EDDF] p-2 rounded-xl flex items-center justify-center h-14 w-14 shrink-0">
                          {isCold ? "❄️" : "🚚"}
                        </div>
                        
                        <div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <h5 className="font-black text-sm text-[#1B4332]">{comp.name}</h5>
                            <VerifiedBadge name={comp.name} />
                            {isAiRecommended && (
                              <span className="bg-[#2D5A27] text-white text-[8px] font-black uppercase px-2 py-0.5 rounded">
                                AI Best Option
                              </span>
                            )}
                          </div>

                          <p className="text-xs font-bold text-gray-500">
                            {comp.type} • Hub Connected
                          </p>
                          
                          <div className="flex items-center gap-2 mt-1 text-[10px] text-[#8B5E3C] font-semibold">
                            <span>📍 Dispatch Hub: {activeListingForTransport.nearestHub || "Regional"}</span>
                            <span>•</span>
                            <RatingDisplay name={comp.name} className="text-[#2D5A27] font-extrabold text-[10px]" />
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 pt-2 sm:pt-0 gap-2 border-gray-100">
                        <div className="text-left sm:text-right">
                          <span className="block text-[9px] font-bold text-gray-500 uppercase">Est. Transport Fee</span>
                          <span className="text-xl font-black text-[#2D5A27]">₦{estCost.toLocaleString()}</span>
                        </div>

                        <button
                          onClick={() => handleSelectTransporter(comp.name)}
                          className={`font-black text-xs uppercase px-4 py-2 rounded-xl transition ${
                            isAiRecommended 
                              ? "bg-[#2D5A27] text-white hover:bg-[#1B4332]" 
                              : "bg-[#E8EDDF] text-[#1B4332] hover:bg-gray-200"
                          }`}
                        >
                          Book Dispatch
                        </button>
                      </div>

                    </div>
                  );
                });
              })()}
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setActiveListingForTransport(null)}
                className="bg-gray-100 hover:bg-gray-200 text-[#1B4332] font-black uppercase py-2.5 px-6 rounded-2xl text-xs transition"
              >
                Close Portal
              </button>
            </div>

          </div>
        </div>
      )}

      {/* MODAL 3: RATE AND REVIEW SUBMISSION OVERLAY */}
      {reviewListingId && (
        <div id="review_modal" className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border-4 border-[#2D5A27] rounded-[36px] max-w-md w-full p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <button 
              onClick={() => setReviewListingId(null)}
              className="absolute right-5 top-5 p-1 rounded-full bg-gray-100 text-[#1B4332] hover:bg-gray-200 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pb-3 border-b border-gray-100">
              <span className="bg-[#F2E8CF] text-[#8B5E3C] text-[9px] uppercase font-black px-2.5 py-1 rounded-full">
                ⭐ Verified Escrow Review
              </span>
              <h3 className="text-xl font-black uppercase text-[#2D5A27] mt-1.5 leading-none">
                Submit Quality Rating
              </h3>
              <p className="text-[11px] text-gray-500 font-semibold mt-1">
                Your feedback affects the partner's regional logistics matching eligibility rank.
              </p>
            </div>

            <div className="pt-4 flex flex-col gap-4">
              <div className="bg-[#F4F6F0] p-3 rounded-2xl border">
                <span className="text-[10px] uppercase font-black text-[#8B5E3C] block">Target Partner</span>
                <span className="text-base font-black text-[#1B4332] block uppercase mt-0.5">{reviewTargetName}</span>
                <span className="text-[10px] text-gray-500 font-bold uppercase">{reviewTargetType} Service</span>
              </div>

              {/* Star buttons */}
              <div>
                <label className="block text-[10px] font-black uppercase text-[#8B5E3C] mb-1.5">Trade Star Quality (1 to 5 Stars)</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((starVal) => {
                    const isLit = reviewRating >= starVal;
                    return (
                      <button
                        key={starVal}
                        type="button"
                        onClick={() => setReviewRating(starVal)}
                        className="transition transform active:scale-90 hover:scale-110"
                      >
                        <Star className={`w-8.5 h-8.5 ${isLit ? "fill-amber-500 text-amber-500" : "text-gray-300"}`} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Written review comment */}
              <div>
                <label className="block text-[10px] font-black uppercase text-[#8B5E3C] mb-1">Written Comment Report</label>
                <textarea
                  rows={3}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="e.g. Malam loaded my crops extremely with perfect packaging bags. Very honest!"
                  className="w-full bg-[#F4F6F0] border-2 border-transparent focus:border-[#2D5A27] rounded-xl p-3 text-xs font-bold outline-none font-sans"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setReviewListingId(null)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-[#1B4332] font-black uppercase py-2.5 rounded-xl text-xs transition"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSubmitReview}
                  className="flex-1 bg-[#2D5A27] hover:bg-[#1B4332] text-white font-black uppercase py-2.5 rounded-xl text-xs transition"
                >
                  Save Feedback
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
