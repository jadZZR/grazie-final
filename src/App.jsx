import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  PlusCircle, 
  User, 
  MapPin, 
  Award, 
  Coffee, 
  X,
  ChefHat,
  Wrench,
  GraduationCap,
  Trees,
  Heart,
  Home,
  Music,
  Smile,
  PawPrint,
  MessageCircle,
  Calendar,
  Star,
  Settings,
  Shield,
  Bell,
  Lock,
  Smartphone,
  LogOut,
  ChevronRight,
  ChevronLeft,
  Camera,
  Mail,
  Phone,
  Send,
  Medal,
  Loader2,
  Map as MapIcon,
  List,
  Filter,
  Check,
  Gift,
  Mic,
  Trophy,
  Zap,
  BookOpen,
  Siren,
  Lightbulb,
  Upload,
  ArrowUpDown,
  Clock,
  RefreshCw,
  Trash2,
  ThumbsUp
} from 'lucide-react';

// --- Données Initiales (Utilisées si rien en mémoire) ---

const INITIAL_USER = {
  id: 'u1',
  name: 'Alessandro',
  email: 'alessandro@grazie.fr',
  phone: '06 12 34 56 78',
  balance: 120,
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alessandro&backgroundColor=ffe4e1',
  bio: 'Toujours partant pour partager un bon petit plat !',
  twoFactorEnabled: false,
  badges: [
    { id: 1, name: 'Bienvenue', icon: '👋', color: 'bg-blue-100 text-blue-600' },
    { id: 2, name: 'Cordon Bleu', icon: '👨‍🍳', color: 'bg-orange-100 text-orange-600' }
  ]
};

const CATEGORIES = [
  { id: 'all', name: 'Tout voir', icon: <Home size={20} /> },
  { id: 'cuisine', name: 'Miam Miam', icon: <ChefHat size={20} /> },
  { id: 'bricolage', name: 'Coup de main', icon: <Wrench size={20} /> },
  { id: 'animaux', name: 'Animaux', icon: <PawPrint size={20} /> },
  { id: 'cours', name: 'Apprendre', icon: <GraduationCap size={20} /> },
  { id: 'jardin', name: 'Potager', icon: <Trees size={20} /> },
];

const INITIAL_LISTINGS = [
  {
    id: 1,
    title: "Mes lasagnes maison (recette de Nonna)",
    category: "cuisine",
    price: 30,
    author: "Maria",
    authorAvatar: "Maria",
    reviews: 12,
    location: "Marseille (13)",
    coords: { top: '80%', left: '60%' },
    image: "lasagnes.jpg",
    description: "Je prépare un grand plat de lasagnes ce dimanche. Il y en a trop pour moi toute seule. C'est la recette de ma grand-mère avec une sauce qui a mijoté 4 heures ! Qui en veut une part ?",
    type: "offre",
    isUrgent: false,
    date: Date.now() - 100000
  },
  {
    id: 2,
    title: "Fuite d'eau sous l'évier !!",
    category: "bricolage",
    price: 60,
    author: "Luigi",
    authorAvatar: "Luigi",
    reviews: 4,
    location: "Lyon (69)",
    coords: { top: '65%', left: '65%' },
    image: "fuite-eau.jpg",
    description: "Au secours ! J'ai de l'eau partout dans la cuisine. Je ne sais pas comment couper l'arrivée d'eau principale. Besoin d'aide ASAP !",
    type: "demande",
    isUrgent: true,
    date: Date.now()
  },
  {
    id: 5,
    title: "Promenade pour Rex le Golden",
    category: "animaux",
    price: 15,
    author: "Thomas",
    authorAvatar: "Thomas",
    reviews: 28,
    location: "Lille (59)",
    coords: { top: '15%', left: '55%' },
    image: "chien-golden.jpg",
    description: "Je suis coincé au travail ce soir jusqu'à tard. Rex, mon Golden Retriever de 2 ans, a besoin de se dégourdir les pattes. Il est très gentil, tire un peu sur la laisse au début mais adore les câlins.",
    type: "demande",
    isUrgent: false,
    date: Date.now() - 500000
  },
  {
    id: 3,
    title: "Quelques accords de guitare",
    category: "cours",
    price: 25,
    author: "Enzo",
    authorAvatar: "Enzo",
    reviews: 8,
    location: "Bordeaux (33)",
    coords: { top: '70%', left: '30%' },
    image: "guitare.jpg",
    description: "Je gratouille un peu depuis 10 ans. Je peux montrer les bases à un débutant avec plaisir : accords majeurs, rythmiques simples et on apprendra 'Jeux Interdits' pour frimer !",
    type: "offre",
    isUrgent: false,
    date: Date.now() - 800000
  },
  {
    id: 4,
    title: "Besoin d'aide pour tailler les rosiers",
    category: "jardin",
    price: 60,
    author: "Giulia",
    authorAvatar: "Giulia",
    reviews: 15,
    location: "Strasbourg (67)",
    coords: { top: '30%', left: '85%' },
    image: "jardin-rosiers.jpg",
    description: "Le printemps arrive et mes rosiers font grise mine. Je ne sais jamais où couper. Je cherche une main verte pour m'aider à leur redonner fière allure.",
    type: "demande",
    isUrgent: false,
    date: Date.now() - 200000
  }
];

const MOCK_REVIEWS = [
  { id: 1, author: "Sophie", text: "Super sympa et très efficace ! Je recommande.", rating: 5 },
  { id: 2, author: "Marc", text: "Un peu de retard mais travail impeccable.", rating: 4 },
  { id: 3, author: "Léa", text: "Merci beaucoup pour l'aide, c'était parfait.", rating: 5 },
];

const INITIAL_CONVERSATIONS = [
  {
    id: 1,
    contact: "Maria",
    contactAvatar: "Maria",
    lastMessage: "C'est parfait, je passe vers 19h !",
    time: "14:30",
    unread: 1,
    messages: [
      { id: 1, text: "Bonjour Maria ! Vos lasagnes ont l'air délicieuses.", sender: "me", time: "14:00" },
      { id: 2, text: "Grazie Alessandro ! Il m'en reste 2 parts.", sender: "other", time: "14:15" },
      { id: 3, text: "C'est parfait, je passe vers 19h !", sender: "me", time: "14:30" }
    ]
  },
  {
    id: 2,
    contact: "Luigi",
    contactAvatar: "Luigi",
    lastMessage: "J'ai une perceuse Bosch, ça ira ?",
    time: "Hier",
    unread: 0,
    messages: [
      { id: 1, text: "Salut Luigi, pour ton étagère...", sender: "me", time: "10:00" },
      { id: 2, text: "J'ai une perceuse Bosch, ça ira ?", sender: "other", time: "10:05" }
    ]
  }
];

const INITIAL_NOTIFICATIONS = [
  { id: 1, type: 'message', text: "Maria vous a envoyé un message", time: "Il y a 5 min", read: false },
  { id: 2, type: 'badge', text: "Bravo ! Badge 'Bienvenue' débloqué", time: "Il y a 2h", read: true },
  { id: 3, type: 'money', text: "Luigi vous a envoyé 40 Gz", time: "Hier", read: true },
];

const DAILY_TIP = {
  title: "Le secret des tomates goûteuses",
  content: "Ne mettez jamais vos tomates au frigo ! Le froid tue leurs arômes. Gardez-les dans une corbeille à l'air libre.",
  icon: <Lightbulb size={24} className="text-yellow-500" />
};

// --- Helpers pour LocalStorage ---
const loadFromStorage = (key, initialValue) => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  } catch (e) {
    console.error("Erreur chargement localStorage", e);
    return initialValue;
  }
};

const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error("Erreur sauvegarde localStorage", e);
  }
};

// --- Composants Visuels ---

const CozyLogo = () => (
  <div className="relative flex flex-col items-center justify-center bg-rose-100 w-12 h-12 md:w-16 md:h-16 rounded-full border-4 border-white shadow-lg transform hover:rotate-6 transition-transform duration-300">
    <div className="absolute -top-1 w-3 h-6 md:w-4 md:h-8 bg-rose-200 rounded-full opacity-50 rotate-45"></div>
    <Heart size={24} className="text-rose-500 fill-rose-500 md:w-8 md:h-8" />
    <span className="font-hand text-[8px] md:text-[10px] text-rose-800 font-bold -mt-1">Grazie</span>
  </div>
);

const Button = ({ children, onClick, variant = 'primary', className = '', disabled = false }) => {
  const baseStyle = "px-6 py-3 rounded-2xl font-hand font-bold text-lg transition-all duration-200 transform active:scale-95 flex items-center justify-center gap-2 shadow-sm border-b-4 active:border-b-0 active:translate-y-1 touch-manipulation";
  
  const variants = {
    primary: "bg-rose-400 border-rose-600 text-white hover:bg-rose-500 shadow-rose-200",
    secondary: "bg-amber-100 border-amber-300 text-amber-900 hover:bg-amber-200",
    outline: "bg-white border-stone-200 text-stone-600 hover:text-rose-500 hover:border-rose-200",
    ghost: "bg-transparent border-transparent text-stone-600 hover:bg-rose-50 shadow-none border-none",
    danger: "bg-red-50 border-red-200 text-red-600 hover:bg-red-100",
    urgent: "bg-red-500 border-red-700 text-white hover:bg-red-600 shadow-red-200 animate-pulse"
  };
  
  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  );
};

const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColors = {
    success: 'bg-emerald-500 border-emerald-600',
    error: 'bg-rose-500 border-rose-600',
    info: 'bg-blue-500 border-blue-600'
  };

  return (
    <div className={`flex items-center gap-3 ${bgColors[type] || bgColors.info} text-white px-6 py-4 rounded-2xl shadow-xl border-b-4 animate-in slide-in-from-bottom-5 duration-300 mb-3 w-[90%] max-w-sm pointer-events-auto mx-auto`}>
      <div className="p-1 bg-white/20 rounded-full">
        {type === 'success' && <Check size={16} />}
        {type === 'error' && <X size={16} />}
        {type === 'info' && <Bell size={16} />}
      </div>
      <p className="font-bold text-sm">{message}</p>
    </div>
  );
};

const handleImageError = (e, text) => {
  e.target.onerror = null; 
  e.target.src = `https://placehold.co/600x400/e2e8f0/1e293b?text=${text}`;
};

const Card = ({ item, onAction, onToggleFavorite, isFavorite, onClick }) => (
  <div 
    onClick={() => onClick(item)}
    className={`bg-white p-3 rounded-[2rem] shadow-lg hover:shadow-xl transition-all duration-300 transform active:scale-[0.98] border relative group cursor-pointer ${item.isUrgent ? 'border-red-400 border-2' : 'border-stone-100'}`}
  >
    {item.isUrgent && (
      <div className="absolute -top-3 -right-2 z-30 bg-red-500 text-white px-3 py-1 rounded-full font-bold text-xs shadow-md border-2 border-white animate-bounce flex items-center gap-1">
        <Siren size={14} /> SOS
      </div>
    )}

    <div className="relative h-48 md:h-52 rounded-[1.5rem] overflow-hidden mb-4 border-4 border-white shadow-inner">
      <img 
        src={item.image} 
        alt={item.title} 
        className="w-full h-full object-cover" 
        onError={(e) => handleImageError(e, item.image)}
      />
      
      <div className="absolute top-3 left-3">
         <span className={`px-3 py-1 rounded-full text-xs md:text-sm font-hand font-bold shadow-md border-2 border-white ${item.type === 'offre' ? 'bg-emerald-400 text-white' : 'bg-amber-400 text-amber-900'}`}>
          {item.type === 'offre' ? 'Je donne ❤️' : 'Je cherche 🤝'}
        </span>
      </div>

      <button 
        onClick={(e) => { e.stopPropagation(); onToggleFavorite(item.id); }}
        className="absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform z-20 touch-manipulation"
      >
        <Heart size={20} className={isFavorite ? "fill-rose-500 text-rose-500" : "text-stone-400"} />
      </button>
    </div>
    
    <div className="px-1 pb-1">
      <div className="flex items-center gap-2 mb-2 text-rose-400 font-bold text-[10px] uppercase tracking-widest">
        {item.category === 'cuisine' && <ChefHat size={14} />}
        {item.category === 'bricolage' && <Wrench size={14} />}
        {item.category === 'jardin' && <Trees size={14} />}
        {item.category === 'cours' && <GraduationCap size={14} />}
        {item.category === 'animaux' && <PawPrint size={14} />}
        {item.category.toUpperCase()}
      </div>

      <h3 className="font-hand text-xl md:text-2xl font-bold text-stone-800 leading-tight mb-2 line-clamp-2 min-h-[3rem]">
        {item.title}
      </h3>
      
      <div className="flex items-center gap-2 mb-4">
        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${item.authorAvatar}&backgroundColor=transparent`} className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-amber-50" alt="Avatar"/>
        <p className="text-stone-500 text-xs md:text-sm line-clamp-1 leading-relaxed italic bg-stone-50 p-1.5 md:p-2 rounded-xl rounded-tl-none w-full">
          "{item.description}"
        </p>
      </div>
      
      <div className="flex items-center justify-between mt-2 bg-amber-50 p-3 rounded-2xl border border-amber-100">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase text-stone-400 font-bold">Lieu</span>
          <span className="text-xs font-bold text-stone-600 flex items-center gap-1">
            <MapPin size={10} /> {item.location.split('(')[0]}
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="text-right">
            <span className="block text-lg md:text-xl font-hand font-bold text-rose-500 leading-none">{item.price} Gz</span>
          </div>
          <button 
            onClick={(e) => { e.stopPropagation(); onAction(item); }}
            className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center shadow-md active:scale-90 border transition-transform ${item.isUrgent ? 'bg-red-500 text-white border-red-600' : 'bg-white text-rose-500 border-rose-100'}`}
          >
            <PlusCircle size={20} />
          </button>
        </div>
      </div>
    </div>
  </div>
);

const SettingsMenuItem = ({ icon: Icon, label, onClick, danger = false }) => (
  <button 
    onClick={onClick}
    className={`w-full p-4 flex items-center justify-between rounded-2xl mb-2 transition-all active:scale-[0.98] ${danger ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-white hover:bg-stone-50 border border-stone-100'}`}
  >
    <div className="flex items-center gap-3">
      <div className={`p-2 rounded-full ${danger ? 'bg-red-100 text-red-600' : 'bg-rose-50 text-rose-500'}`}>
        <Icon size={20} />
      </div>
      <span className="font-bold text-lg">{label}</span>
    </div>
    <ChevronRight size={20} className="text-stone-300" />
  </button>
);

const Toggle = ({ enabled, onToggle }) => (
  <button 
    onClick={onToggle}
    className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 relative touch-manipulation ${enabled ? 'bg-emerald-400' : 'bg-stone-200'}`}
  >
    <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${enabled ? 'translate-x-6' : 'translate-x-0'}`}></div>
  </button>
);

const Confetti = () => (
  <div className="fixed inset-0 pointer-events-none z-[150] overflow-hidden">
    {[...Array(50)].map((_, i) => (
      <div
        key={i}
        className="absolute w-3 h-3 rounded-full"
        style={{
          backgroundColor: ['#E05D4E', '#F4A261', '#2A9D8F', '#E9C46A'][Math.floor(Math.random() * 4)],
          left: `${Math.random() * 100}%`,
          top: `-20px`,
          animation: `fall ${Math.random() * 2 + 2}s linear infinite`,
          animationDelay: `${Math.random() * 2}s`
        }}
      />
    ))}
    <style>{`
      @keyframes fall {
        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
      }
    `}</style>
  </div>
);

// --- NOUVEAU COMPOSANT : Écran de création de compte ---
const Onboarding = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [avatarSeed, setAvatarSeed] = useState(Date.now().toString());
  const [customAvatar, setCustomAvatar] = useState(null);
  const fileInputRef = useRef(null);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setCustomAvatar(imageUrl);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newUser = {
      id: `u_${Date.now()}`,
      name: name,
      email: email || `${name.toLowerCase().replace(/\s/g, '.')}@grazie.fr`,
      phone: phone,
      balance: 50, // Cadeau de bienvenue
      avatar: customAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${avatarSeed}&backgroundColor=ffe4e1`,
      bio: `Nouveau membre ${city ? `à ${city}` : 'dans la communauté'} !`,
      twoFactorEnabled: false,
      badges: [
        { id: 1, name: 'Bienvenue', icon: '👋', color: 'bg-blue-100 text-blue-600' }
      ]
    };
    onComplete(newUser);
  };

  return (
    <div className="min-h-screen bg-[#FFFBF0] flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <style>{`
          .vichy-pattern {
            background-color: #FFFBF0;
            background-image: 
              linear-gradient(45deg, #FFE4E1 25%, transparent 25%, transparent 75%, #FFE4E1 75%, #FFE4E1),
              linear-gradient(45deg, #FFE4E1 25%, transparent 25%, transparent 75%, #FFE4E1 75%, #FFE4E1);
            background-size: 40px 40px;
            background-position: 0 0, 20px 20px;
          }
        `}</style>
        <div className="absolute inset-0 vichy-pattern opacity-50"></div>
        
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl max-w-md w-full relative z-10 border-4 border-white animate-in zoom-in-95 duration-500">
             <div className="text-center mb-8">
                 <div className="mx-auto mb-4 scale-150 origin-bottom flex justify-center"><CozyLogo /></div>
                 <h1 className="font-hand text-4xl font-bold text-stone-800 mb-2">Bienvenue !</h1>
                 <p className="text-stone-500">Créez votre profil pour rejoindre l'aventure Grazie.</p>
             </div>

             <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex justify-center mb-6">
                    <div className="relative group">
                        <img 
                            src={customAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${avatarSeed}&backgroundColor=ffe4e1`} 
                            className="w-32 h-32 rounded-full border-4 border-white shadow-lg bg-rose-100 object-cover cursor-pointer hover:opacity-90 transition-opacity" 
                            alt="Avatar"
                            onClick={() => fileInputRef.current.click()}
                        />
                        
                        <div 
                            className="absolute inset-0 bg-black/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                            onClick={() => fileInputRef.current.click()}
                        >
                            <span className="text-white text-xs font-bold flex items-center gap-1"><Camera size={16}/> Photo</span>
                        </div>

                        <button 
                            type="button" 
                            onClick={(e) => {
                                e.stopPropagation();
                                setCustomAvatar(null); 
                                setAvatarSeed(Date.now().toString());
                            }}
                            className="absolute bottom-0 right-0 bg-white text-stone-500 p-2 rounded-full shadow-md hover:text-rose-500 hover:bg-rose-50 transition-colors border-2 border-stone-100"
                            title="Générer un avatar aléatoire"
                        >
                            <RefreshCw size={16} />
                        </button>

                        <input 
                            type="file" 
                            ref={fileInputRef} 
                            className="hidden" 
                            accept="image/*"
                            onChange={handleAvatarChange}
                        />
                    </div>
                </div>

                <div>
                    <label className="ml-4 text-xs font-bold text-stone-400 uppercase">Prénom</label>
                    <input 
                        type="text" 
                        required 
                        placeholder="Ton prénom" 
                        className="w-full px-6 py-3 text-base rounded-2xl bg-stone-50 border-2 border-transparent focus:bg-white focus:border-rose-300 outline-none font-bold text-stone-700"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div>
                    <label className="ml-4 text-xs font-bold text-stone-400 uppercase">Email</label>
                    <input 
                        type="email" 
                        required 
                        placeholder="ton.email@exemple.com" 
                        className="w-full px-6 py-3 text-base rounded-2xl bg-stone-50 border-2 border-transparent focus:bg-white focus:border-rose-300 outline-none font-medium text-stone-700"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div>
                    <label className="ml-4 text-xs font-bold text-stone-400 uppercase">Téléphone</label>
                    <input 
                        type="tel" 
                        required 
                        placeholder="06 12 34 56 78" 
                        className="w-full px-6 py-3 text-base rounded-2xl bg-stone-50 border-2 border-transparent focus:bg-white focus:border-rose-300 outline-none font-medium text-stone-700"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                    />
                </div>

                 <div>
                    <label className="ml-4 text-xs font-bold text-stone-400 uppercase">Ville (Optionnel)</label>
                    <input 
                        type="text" 
                        placeholder="Ex: Lyon" 
                        className="w-full px-6 py-3 text-base rounded-2xl bg-stone-50 border-2 border-transparent focus:bg-white focus:border-rose-300 outline-none font-medium text-stone-700"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                    />
                </div>

                <Button className="w-full py-4 text-xl shadow-xl shadow-rose-200 justify-center mt-2">
                    C'est parti ! 🚀
                </Button>
             </form>

             <div className="mt-6 pt-4 border-t border-stone-100 text-center">
                 <button onClick={() => onComplete(INITIAL_USER)} className="text-stone-400 text-xs font-bold hover:text-rose-500 underline">
                     Ou tester le mode démo (Alessandro)
                 </button>
             </div>
        </div>
    </div>
  );
};

// --- Application Principale ---

export default function GrazieApp() {
  const [loading, setLoading] = useState(true);
  
  const [user, setUser] = useState(() => loadFromStorage('grazie_user', null));
  const [listings, setListings] = useState(() => loadFromStorage('grazie_listings', INITIAL_LISTINGS));
  const [conversations, setConversations] = useState(() => loadFromStorage('grazie_conversations', INITIAL_CONVERSATIONS));
  const [favorites, setFavorites] = useState(() => loadFromStorage('grazie_favorites', []));

  const [activeTab, setActiveTab] = useState('home'); 
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showModal, setShowModal] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [showNotifications, setShowNotifications] = useState(false);
  const [viewMode, setViewMode] = useState('list');
  
  const [selectedListing, setSelectedListing] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 100 });
  const [sortBy, setSortBy] = useState('date_desc');
  const [challengeProgress, setChallengeProgress] = useState(34);
  
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [pendingItem, setPendingItem] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [balanceBump, setBalanceBump] = useState(false);
  const [showDailyGift, setShowDailyGift] = useState(false);
  const [giftOpened, setGiftOpened] = useState(false);
  
  const [settingsView, setSettingsView] = useState(null); 
  
  const [newListing, setNewListing] = useState({
    title: '', category: 'bricolage', price: 20, location: '', description: '', type: 'offre', isUrgent: false
  });
  const [newListingImage, setNewListingImage] = useState(null);

  const [messageInput, setMessageInput] = useState("");
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null); 

  useEffect(() => {
     if (user) saveToStorage('grazie_user', user);
  }, [user]);

  useEffect(() => saveToStorage('grazie_listings', listings), [listings]);
  useEffect(() => saveToStorage('grazie_conversations', conversations), [conversations]);
  useEffect(() => saveToStorage('grazie_favorites', favorites), [favorites]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [conversations, activeConversationId, isTyping]);

  useEffect(() => {
    if (user) {
        setBalanceBump(true);
        const timer = setTimeout(() => setBalanceBump(false), 300);
        return () => clearTimeout(timer);
    }
  }, [user?.balance]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      if (user) setTimeout(() => setShowDailyGift(true), 500); 
    }, 2500);
    return () => clearTimeout(timer);
  }, [user]);

  const handleSignup = (newUser) => {
      setUser(newUser);
      saveToStorage('grazie_user', newUser);
      addToast(`Bienvenue ${newUser.name} !`, 'success');
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 4000);
      setTimeout(() => setShowDailyGift(true), 2000);
  };

  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const getSortedAndFilteredListings = () => {
    let filtered = listings.filter(item => 
      (selectedCategory === 'all' || item.category === selectedCategory) &&
      (item.title.toLowerCase().includes(searchTerm.toLowerCase()) || item.location.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (item.price >= priceRange.min && item.price <= priceRange.max)
    );

    switch (sortBy) {
      case 'price_asc':
        return filtered.sort((a, b) => a.price - b.price);
      case 'price_desc':
        return filtered.sort((a, b) => b.price - a.price);
      case 'date_desc':
      default:
        return filtered.sort((a, b) => (b.date || 0) - (a.date || 0));
    }
  };

  const filteredListings = getSortedAndFilteredListings();

  const deleteListing = (id) => {
    setListings(prev => prev.filter(l => l.id !== id));
    addToast("Annonce supprimée.", "info");
  };

  const toggleFavorite = (id) => {
    setFavorites(prev => {
      const isFav = prev.includes(id);
      if (isFav) {
        addToast("Retiré des coups de cœur", "info");
        return prev.filter(fid => fid !== id);
      } else {
        addToast("Ajouté aux coups de cœur !", "success");
        return [...prev, id];
      }
    });
  };

  const initTransaction = (item) => {
    setSelectedListing(null);
    if (item.type === 'offre') {
      setPendingItem(item);
      setShowBookingModal(true);
    } else {
      setShowModal({ type: 'success', message: `C'est adorable de votre part d'aider ${item.author}.` });
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 4000);
    }
  };

  const confirmBooking = () => {
    if (!pendingItem) return;
    
    if (user.balance >= pendingItem.price) {
      setUser(prev => ({ ...prev, balance: prev.balance - pendingItem.price }));
      setShowBookingModal(false);
      addToast(`Réservé pour le ${selectedDate} !`, "success");
      setPendingItem(null);
      setSelectedDate(null);
      setShowConfetti(true);
      setChallengeProgress(prev => Math.min(prev + 5, 100));
      setTimeout(() => setShowConfetti(false), 4000);
    } else {
      setShowBookingModal(false);
      setShowModal({ type: 'low_funds', message: "Oh zut alors... Il vous manque quelques Grazies." });
    }
  };

  const claimDailyGift = () => {
    setGiftOpened(true);
    setTimeout(() => {
      setUser(prev => ({ ...prev, balance: prev.balance + 10 }));
      setShowConfetti(true);
      setTimeout(() => {
        setShowConfetti(false);
        setShowDailyGift(false);
        setGiftOpened(false);
      }, 3000);
    }, 800);
  };

  const handleNewListingImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setNewListingImage(imageUrl);
    }
  };

  const handlePostListing = (e) => {
    e.preventDefault();
    const listing = {
      id: Date.now(),
      ...newListing,
      author: user.name,
      authorAvatar: user.name,
      reviews: 0,
      image: newListingImage || "defaut-annonce.jpg",
      coords: { top: '50%', left: '50%' },
      date: Date.now()
    };
    setListings([listing, ...listings]);
    setActiveTab('home');
    addToast("Votre annonce est en ligne !", "success");
    setNewListing({ title: '', category: 'bricolage', price: 20, location: '', description: '', type: 'offre', isUrgent: false });
    setNewListingImage(null); 
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setUser({...user}); 
    saveToStorage('grazie_user', user);
    setSettingsView('menu');
    addToast("Profil mis à jour !", "success");
  };

  const handleUpdateSecurity = (e) => {
    e.preventDefault();
    setSettingsView('menu');
    addToast("Paramètres de sécurité enregistrés", "success");
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setUser(prev => ({ ...prev, avatar: imageUrl }));
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageInput.trim() || !activeConversationId) return;

    const currentConvId = activeConversationId;
    const newMessage = { id: Date.now(), text: messageInput, sender: "me", time: "À l'instant" };
    
    setConversations(prev => prev.map(conv => {
      if (conv.id === currentConvId) {
        return { ...conv, messages: [...conv.messages, newMessage], lastMessage: messageInput, time: "À l'instant" };
      }
      return conv;
    }));
    
    setMessageInput("");
    setIsTyping(true); 

    setTimeout(() => {
      const neighborResponses = [
        "C'est noté, merci beaucoup voisin !",
        "Super, ça marche pour moi ! 😊",
        "Je suis disponible si besoin, n'hésite pas.",
        "Ah génial, merci pour l'info !",
        "D'accord, on fait comme ça.",
        "Pas de souci, à très vite !",
        "C'est gentil, merci !"
      ];
      const randomResponse = neighborResponses[Math.floor(Math.random() * neighborResponses.length)];
      
      const replyMessage = { 
        id: Date.now() + 1, 
        text: randomResponse, 
        sender: "other", 
        time: "À l'instant" 
      };

      setConversations(prev => prev.map(conv => {
        if (conv.id === currentConvId) {
          return { ...conv, messages: [...conv.messages, replyMessage], lastMessage: randomResponse, time: "À l'instant" };
        }
        return conv;
      }));
      
      setIsTyping(false); 
      addToast("Nouveau message reçu", "info");
    }, 1500);
  };

  const sendVoiceNote = () => {
    if (!activeConversationId) return;
    const newMessage = { id: Date.now(), text: "🎤 Message vocal (0:12)", sender: "me", time: "À l'instant", isVoice: true };
    setConversations(prev => prev.map(conv => {
      if (conv.id === activeConversationId) {
        return { ...conv, messages: [...conv.messages, newMessage], lastMessage: "🎤 Message vocal", time: "À l'instant" };
      }
      return conv;
    }));
  };

  const startConversation = (contactName, contactAvatar) => {
    const existing = conversations.find(c => c.contact === contactName);
    if (existing) {
      setActiveConversationId(existing.id);
    } else {
      const newId = Date.now();
      const newConv = {
        id: newId,
        contact: contactName,
        contactAvatar: contactAvatar,
        lastMessage: "Nouvelle discussion",
        time: "À l'instant",
        unread: 0,
        messages: []
      };
      setConversations([newConv, ...conversations]);
      setActiveConversationId(newId);
    }
    setActiveTab('messages');
    setSelectedListing(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFFBF0] flex flex-col items-center justify-center z-50 fixed inset-0">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Pacifico&family=Quicksand:wght@400;500;600;700&display=swap');
          .font-hand { font-family: 'Pacifico', cursive; }
          .font-sans { font-family: 'Quicksand', sans-serif; }
          .vichy-pattern {
             background-color: #FFFBF0;
             background-image: 
               linear-gradient(45deg, #FFE4E1 25%, transparent 25%, transparent 75%, #FFE4E1 75%, #FFE4E1),
               linear-gradient(45deg, #FFE4E1 25%, transparent 25%, transparent 75%, #FFE4E1 75%, #FFE4E1);
             background-size: 40px 40px;
             background-position: 0 0, 20px 20px;
           }
           @keyframes heartbeat {
             0%, 100% { transform: scale(1); }
             50% { transform: scale(1.1); }
           }
        `}</style>
        <div className="absolute inset-0 vichy-pattern opacity-50"></div>
        <div className="relative z-10 flex flex-col items-center animate-in fade-in zoom-in duration-1000">
           <div className="relative flex flex-col items-center justify-center bg-rose-100 w-32 h-32 rounded-full border-8 border-white shadow-2xl mb-6" style={{ animation: 'heartbeat 1.5s infinite ease-in-out' }}>
              <div className="absolute -top-2 w-8 h-16 bg-rose-200 rounded-full opacity-50 rotate-45"></div>
              <Heart size={64} className="text-rose-500 fill-rose-500" />
           </div>
           <h1 className="font-hand text-6xl font-bold text-stone-800 mb-2 tracking-wide">Grazie</h1>
           <p className="text-rose-400 font-bold text-xl uppercase tracking-widest">La Dolce Vita</p>
        </div>
      </div>
    );
  }

  if (!user) {
      return (
        <>
            {showConfetti && <Confetti />}
            <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-[200] flex flex-col items-center w-full px-4 pointer-events-none">
                {toasts.map(toast => (
                <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => removeToast(toast.id)} />
                ))}
            </div>
            <Onboarding onComplete={handleSignup} />
        </>
      );
  }

  // --- RENDU PRINCIPAL (Si utilisateur connecté) ---
  return (
    <div className="min-h-screen bg-[#FFFBF0] text-stone-700 font-sans selection:bg-rose-200 flex flex-col pb-32 md:pb-0 relative overflow-x-hidden">
      {showConfetti && <Confetti />}
      
      {/* Toast Container */}
      <div className="fixed bottom-24 md:bottom-8 left-1/2 transform -translate-x-1/2 z-[200] flex flex-col items-center w-full pointer-events-none">
        {toasts.map(toast => (
          <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => removeToast(toast.id)} />
        ))}
      </div>

      {/* Styles & Pattern Background */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Pacifico&family=Quicksand:wght@400;500;600;700&display=swap');
        .font-hand { font-family: 'Pacifico', cursive; }
        .font-sans { font-family: 'Quicksand', sans-serif; }
        /* Scrollbar caché pour mobile */
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none;  scrollbar-width: none; }
        .vichy-pattern {
          background-color: #FFFBF0;
          background-image: 
            linear-gradient(45deg, #FFE4E1 25%, transparent 25%, transparent 75%, #FFE4E1 75%, #FFE4E1),
            linear-gradient(45deg, #FFE4E1 25%, transparent 25%, transparent 75%, #FFE4E1 75%, #FFE4E1);
          background-size: 40px 40px;
          background-position: 0 0, 20px 20px;
        }
        .paper-texture {
          background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23e0cfc5' fill-opacity='0.2' fill-rule='evenodd'/%3E%3C/svg%3E");
        }
      `}</style>

      {/* --- Header --- */}
      <header className="sticky top-0 z-40 bg-[#FFFBF0]/90 backdrop-blur-md border-b-4 border-rose-100 shadow-sm transition-all duration-300">
        <div className="max-w-5xl mx-auto px-4 h-20 md:h-24 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer transform active:scale-95 transition-transform" onClick={() => { setActiveTab('home'); setActiveConversationId(null); }}>
            <CozyLogo />
            <div className="flex flex-col">
              <span className="font-hand text-2xl md:text-3xl font-bold text-rose-500 leading-none mt-2">Grazie</span>
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <div className="flex bg-white px-3 py-1.5 md:px-4 md:py-2 rounded-2xl items-center gap-2 border-2 border-amber-100 shadow-sm">
              <div className={`flex items-center gap-1 transition-transform duration-300 ${balanceBump ? 'scale-125 text-rose-500' : ''}`}>
                <span className="font-hand font-bold text-xl md:text-2xl text-amber-500 leading-none">{user.balance}</span>
                <span className="text-xs md:text-sm font-bold text-amber-400">Gz</span>
              </div>
            </div>

            <button 
              onClick={() => setActiveTab('post')}
              className="md:flex hidden bg-rose-400 text-white px-6 py-3 rounded-2xl font-hand font-bold text-lg hover:bg-rose-500 transition-all items-center gap-2 shadow-rose-200 shadow-lg border-b-4 border-rose-600 active:border-b-0 active:translate-y-1"
            >
              <PlusCircle size={20} />
              Petite Annonce
            </button>
            
            <button 
              onClick={() => { setActiveTab('messages'); setActiveConversationId(null); }} 
              className={`hidden md:flex w-12 h-12 rounded-full items-center justify-center border-4 border-white shadow-md transition-all ${activeTab === 'messages' ? 'bg-rose-500 text-white' : 'bg-rose-100 text-rose-500 hover:bg-rose-200'}`}
            >
              <MessageCircle size={24} />
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center border-4 border-white shadow-md transition-all active:scale-90 ${showNotifications ? 'bg-amber-400 text-white' : 'bg-amber-100 text-amber-500 hover:bg-amber-200'}`}
              >
                <Bell size={20} className="md:w-6 md:h-6" />
              </button>
              {notifications.some(n => !n.read) && (
                <span className="absolute top-0 right-0 w-3 h-3 md:w-4 md:h-4 bg-red-500 rounded-full border-2 border-white"></span>
              )}
              
              {/* Notifications Dropdown */}
              {showNotifications && (
                <div className="absolute top-12 right-0 w-72 md:w-80 bg-white rounded-[2rem] shadow-xl border-4 border-stone-100 z-50 animate-in slide-in-from-top-4 duration-200 overflow-hidden">
                  <div className="p-4 bg-amber-50 border-b border-amber-100">
                    <h3 className="font-hand text-xl font-bold text-stone-800">Quoi de neuf ?</h3>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notifications.map(notif => (
                      <div key={notif.id} className={`p-4 border-b border-stone-50 hover:bg-stone-50 flex items-start gap-3 ${!notif.read ? 'bg-blue-50/30' : ''}`}>
                        <div className={`p-2 rounded-full shrink-0 ${notif.type === 'message' ? 'bg-rose-100 text-rose-500' : notif.type === 'badge' ? 'bg-blue-100 text-blue-500' : 'bg-emerald-100 text-emerald-500'}`}>
                          {notif.type === 'message' && <MessageCircle size={16} />}
                          {notif.type === 'badge' && <Medal size={16} />}
                          {notif.type === 'money' && <PlusCircle size={16} />}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-stone-700 leading-tight">{notif.text}</p>
                          <span className="text-[10px] text-stone-400 font-bold uppercase">{notif.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button onClick={() => setShowNotifications(false)} className="w-full py-3 text-center text-xs font-bold text-stone-400 hover:bg-stone-50">Fermer</button>
                </div>
              )}
            </div>

            <button onClick={() => { setActiveTab('profile'); setSettingsView(null); setActiveConversationId(null); }} className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border-4 border-white shadow-md p-0.5 bg-rose-100 active:scale-90 transition-transform">
              <img src={user.avatar} alt="Profile" className="w-full h-full rounded-full" />
            </button>
          </div>
        </div>
      </header>

      {/* --- Main Content --- */}
      <main className="flex-grow w-full max-w-5xl mx-auto px-4 py-6 md:py-8 paper-texture relative">
        
        {/* VIEW: HOME */}
        {activeTab === 'home' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Hero Section */}
            <div className="mb-8 md:mb-12 bg-white p-2 rounded-[2rem] md:rounded-[3rem] shadow-xl border border-stone-100 transform rotate-1">
              <div className="bg-rose-50 rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden relative min-h-[200px] md:min-h-[300px] flex items-center p-6 md:p-12 border-2 border-dashed border-rose-200">
                
                <div className="absolute top-0 right-0 w-64 h-64 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 translate-y-1/2 -translate-x-1/2"></div>

                <div className="relative z-10 w-full flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
                  <div className="max-w-lg text-center md:text-left">
                    <span className="inline-block px-3 py-1 rounded-full bg-white text-rose-500 text-xs md:text-sm font-bold shadow-sm mb-3 md:mb-4 transform -rotate-2">
                      🇫🇷 Partout en France
                    </span>
                    <h1 className="font-hand text-4xl md:text-6xl font-bold text-stone-800 mb-3 md:mb-4 leading-tight">
                      On s'entraide <br/><span className="text-rose-500">au quotidien.</span>
                    </h1>
                    
                    <div className="flex gap-2 max-w-md mx-auto md:mx-0">
                      <div className="flex-1 bg-white p-1.5 md:p-2 rounded-2xl shadow-lg border-2 border-rose-100 flex items-center gap-2">
                         <MapPin className="text-rose-400 ml-2" size={20} />
                         <input 
                          type="text" 
                          placeholder="Quelle ville ?" 
                          className="flex-1 bg-transparent border-none outline-none font-bold text-stone-600 placeholder:text-stone-300 text-base"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                         />
                         <button className="bg-rose-500 text-white rounded-xl p-2 font-bold hover:bg-rose-600 transition-colors">
                           <Search size={20} />
                         </button>
                      </div>
                      <button 
                        onClick={() => setShowFilters(!showFilters)}
                        className={`p-3 md:p-4 rounded-2xl shadow-lg border-2 transition-all flex items-center justify-center ${showFilters ? 'bg-amber-400 border-amber-500 text-white' : 'bg-white border-stone-200 text-stone-500 hover:text-amber-500'}`}
                      >
                        <Filter size={20} className="md:w-6 md:h-6" />
                      </button>
                      <button 
                        onClick={() => setViewMode(viewMode === 'list' ? 'map' : 'list')}
                        className={`p-3 md:p-4 rounded-2xl shadow-lg border-2 transition-all flex items-center justify-center ${viewMode === 'map' ? 'bg-rose-400 border-rose-500 text-white' : 'bg-white border-stone-200 text-stone-500 hover:text-rose-500'}`}
                        title="Voir la carte"
                      >
                        {viewMode === 'list' ? <MapIcon size={20} className="md:w-6 md:h-6" /> : <List size={20} className="md:w-6 md:h-6" />}
                      </button>
                    </div>

                    {/* Filter Panel */}
                    {showFilters && (
                      <div className="mt-4 bg-white p-4 md:p-6 rounded-2xl shadow-lg border-2 border-amber-100 animate-in slide-in-from-top-2">
                         <div className="flex flex-col md:flex-row gap-4 md:gap-8">
                            <div className="flex-1">
                                <h4 className="font-bold text-stone-700 mb-3 text-sm uppercase">Prix Maximum (Grazies)</h4>
                                <div className="flex items-center gap-4">
                                  <input 
                                    type="range" min="0" max="100" 
                                    value={priceRange.max} 
                                    onChange={(e) => setPriceRange({...priceRange, max: parseInt(e.target.value)})}
                                    className="w-full accent-rose-500 h-2 bg-stone-200 rounded-lg appearance-none"
                                  />
                                  <span className="font-bold text-rose-500 whitespace-nowrap">0 - {priceRange.max} Gz</span>
                                </div>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-stone-700 mb-3 text-sm uppercase">Trier par</h4>
                                <div className="flex gap-2">
                                  <button 
                                    onClick={() => setSortBy('date_desc')}
                                    className={`flex-1 md:flex-none px-4 py-2 rounded-xl text-xs font-bold transition-all ${sortBy === 'date_desc' ? 'bg-rose-100 text-rose-600 border border-rose-200' : 'bg-stone-50 text-stone-500'}`}
                                  >
                                    <Clock size={14} className="inline mr-1"/> Récent
                                  </button>
                                   <button 
                                    onClick={() => setSortBy('price_asc')}
                                    className={`flex-1 md:flex-none px-4 py-2 rounded-xl text-xs font-bold transition-all ${sortBy === 'price_asc' ? 'bg-rose-100 text-rose-600 border border-rose-200' : 'bg-stone-50 text-stone-500'}`}
                                  >
                                    <ArrowUpDown size={14} className="inline mr-1"/> Prix
                                  </button>
                                </div>
                            </div>
                         </div>
                      </div>
                    )}

                  </div>
                  <div className="hidden md:block transform hover:rotate-2 transition-transform duration-500">
                    <img 
                      src="banniere-accueil.jpg" 
                      className="rounded-[2rem] border-8 border-white shadow-2xl rotate-3 w-72"
                      alt="Happy people"
                      onError={(e) => handleImageError(e, 'banniere-accueil.jpg')}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Categories Mobile Scroll */}
            <div className="flex md:flex-wrap overflow-x-auto snap-x no-scrollbar pb-4 -mx-4 px-4 md:mx-0 md:px-0 md:justify-center gap-3 md:gap-4 mb-8 md:mb-12">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`snap-center shrink-0 flex flex-col items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-3xl transition-all duration-300 border-b-4 active:border-b-0 active:translate-y-1 ${
                    selectedCategory === cat.id 
                      ? 'bg-rose-500 border-rose-700 text-white shadow-lg scale-105 md:scale-110 rotate-1' 
                      : 'bg-white border-stone-200 text-stone-500 hover:bg-rose-50 hover:text-rose-500 hover:border-rose-200 shadow-sm'
                  }`}
                >
                  <div className="mb-1 transform scale-90 md:scale-100">{cat.icon}</div>
                  <span className="font-hand font-bold text-xs md:text-sm leading-none whitespace-nowrap">{cat.name}</span>
                </button>
              ))}
            </div>

            {/* --- NOUVEAU: LE KIOSQUE DES VOISINS --- */}
            <div className="mb-8 md:mb-12 bg-yellow-50 rounded-[2.5rem] p-6 border-4 border-white shadow-lg flex flex-col md:flex-row items-center gap-6 animate-in slide-in-from-bottom-8 duration-700 relative overflow-hidden group hover:scale-[1.01] transition-transform">
              <div className="absolute top-0 right-0 bg-yellow-200 text-yellow-800 text-xs font-bold px-3 py-1 rounded-bl-xl border-l border-b border-white shadow-sm">
                Le Kiosque
              </div>
              <div className="bg-yellow-100 p-4 rounded-full shadow-inner border border-yellow-200">
                <BookOpen size={32} className="text-yellow-600" />
              </div>
              <div className="flex-1 w-full text-center md:text-left">
                <h3 className="font-hand text-xl md:text-2xl font-bold text-stone-800 mb-2">{DAILY_TIP.title}</h3>
                <p className="text-stone-600 text-sm italic">"{DAILY_TIP.content}"</p>
              </div>
            </div>

            {/* CONTENT AREA: LIST OR MAP */}
            {viewMode === 'list' ? (
              <>
                <div id="listings" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 pb-4">
                  {filteredListings.map(item => (
                    <Card 
                      key={item.id} 
                      item={item} 
                      onAction={initTransaction} 
                      onToggleFavorite={toggleFavorite}
                      isFavorite={favorites.includes(item.id)}
                      onClick={setSelectedListing}
                    />
                  ))}
                </div>
                {filteredListings.length === 0 && (
                  <div className="text-center py-12 md:py-24 px-4 bg-white rounded-[3rem] border-4 border-dashed border-rose-200 mx-auto max-w-2xl mt-8">
                    <div className="bg-rose-50 w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                      <Coffee size={32} className="text-rose-400" />
                    </div>
                    <h3 className="font-hand text-2xl md:text-3xl font-bold text-stone-800 mb-2">Pas d'annonces ici...</h3>
                    <p className="text-stone-500 text-sm">Essayez une autre recherche ou une autre ville !</p>
                  </div>
                )}
              </>
            ) : (
              <div className="bg-blue-50 rounded-[2.5rem] border-4 border-white shadow-xl h-[500px] md:h-[600px] relative overflow-hidden animate-in zoom-in-95 duration-300">
                {/* Simulated Map Background */}
                <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(#a5b4fc 2px, transparent 2px)', backgroundSize: '30px 30px'}}></div>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                   <span className="text-6xl md:text-9xl text-blue-100 font-hand opacity-50 rotate-[-10deg]">La France</span>
                </div>
                
                {/* Map Pins */}
                {filteredListings.map(item => (
                  <div 
                    key={item.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-10 hover:z-20 transition-all duration-300 hover:scale-110"
                    style={{ top: item.coords?.top || '50%', left: item.coords?.left || '50%' }}
                    onClick={() => setSelectedListing(item)}
                  >
                    <div className={`relative px-3 py-1.5 md:px-4 md:py-2 rounded-xl shadow-lg border-2 ${item.isUrgent ? 'bg-red-500 border-red-600 text-white animate-pulse' : item.type === 'offre' ? 'bg-white border-emerald-400 text-emerald-700' : 'bg-white border-amber-400 text-amber-800'} font-bold text-[10px] md:text-xs whitespace-nowrap flex items-center gap-2`}>
                      {item.isUrgent && <Siren size={12} />}
                      {item.type === 'offre' && !item.isUrgent ? <Heart size={12} fill="currentColor"/> : !item.isUrgent && <Smile size={12}/>}
                      {item.price} Gz
                      <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 border-b-2 border-r-2 ${item.isUrgent ? 'bg-red-500 border-red-600' : item.type === 'offre' ? 'bg-white border-emerald-400' : 'bg-white border-amber-400'} transform rotate-45`}></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* VIEW: MESSAGES (LE PAPOTAGE) */}
        {activeTab === 'messages' && (
          <div className="max-w-4xl mx-auto h-[75vh] md:h-[70vh] bg-white rounded-[2.5rem] shadow-xl border-b-8 border-stone-100 overflow-hidden flex animate-in zoom-in-95 duration-300 relative">
            {/* Sidebar List */}
            <div className={`w-full md:w-1/3 border-r border-stone-100 flex flex-col ${activeConversationId ? 'hidden md:flex' : 'flex'}`}>
              <div className="p-6 border-b border-stone-100 bg-rose-50">
                <h2 className="font-hand text-2xl font-bold text-stone-800 flex items-center gap-2">
                  <MessageCircle className="text-rose-500" /> Papotage
                </h2>
              </div>
              <div className="flex-1 overflow-y-auto">
                {conversations.map(conv => (
                  <div 
                    key={conv.id}
                    onClick={() => setActiveConversationId(conv.id)}
                    className={`p-4 flex items-center gap-3 cursor-pointer hover:bg-stone-50 transition-colors ${activeConversationId === conv.id ? 'bg-amber-50 border-r-4 border-amber-300' : ''}`}
                  >
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${conv.contactAvatar}&backgroundColor=transparent`} className="w-12 h-12 rounded-full bg-white border border-stone-200" alt=""/>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-1">
                        <span className="font-bold text-stone-800">{conv.contact}</span>
                        <span className="text-[10px] text-stone-400 font-bold">{conv.time}</span>
                      </div>
                      <p className="text-sm text-stone-500 truncate">{conv.lastMessage}</p>
                    </div>
                    {conv.unread > 0 && (
                      <div className="w-5 h-5 bg-rose-500 rounded-full flex items-center justify-center text-[10px] text-white font-bold">
                        {conv.unread}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Chat View */}
            <div className={`w-full md:w-2/3 flex flex-col ${!activeConversationId ? 'hidden md:flex' : 'flex'}`}>
              {activeConversationId ? (
                <>
                  <div className="p-4 border-b border-stone-100 flex items-center gap-3 bg-white">
                    <button onClick={() => setActiveConversationId(null)} className="md:hidden p-2 rounded-full hover:bg-stone-100">
                      <ChevronRight size={20} className="rotate-180" />
                    </button>
                    <img 
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${conversations.find(c => c.id === activeConversationId).contactAvatar}&backgroundColor=transparent`} 
                      className="w-10 h-10 rounded-full bg-stone-100" 
                      alt=""
                    />
                    <span className="font-bold text-lg text-stone-800">
                      {conversations.find(c => c.id === activeConversationId).contact}
                    </span>
                  </div>

                  <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 bg-stone-50">
                    {conversations.find(c => c.id === activeConversationId).messages.map(msg => (
                      <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] p-3 md:p-4 rounded-2xl ${msg.sender === 'me' ? 'bg-rose-400 text-white rounded-br-none shadow-md shadow-rose-200' : 'bg-white text-stone-700 rounded-bl-none shadow-sm'}`}>
                          <p className="text-sm flex items-center gap-2">
                            {msg.isVoice && <Mic size={14} />}
                            {msg.text}
                          </p>
                          <span className={`text-[10px] block mt-1 opacity-70 ${msg.sender === 'me' ? 'text-white' : 'text-stone-400'}`}>
                            {msg.time}
                          </span>
                        </div>
                      </div>
                    ))}
                    {isTyping && (
                      <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <div className="bg-white p-4 rounded-2xl rounded-bl-none shadow-sm flex gap-1">
                          <span className="w-2 h-2 bg-stone-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                          <span className="w-2 h-2 bg-stone-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                          <span className="w-2 h-2 bg-stone-400 rounded-full animate-bounce"></span>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  <form onSubmit={handleSendMessage} className="p-3 md:p-4 bg-white border-t border-stone-100 flex gap-2 items-center">
                    <button 
                      type="button" 
                      onClick={sendVoiceNote}
                      className="bg-stone-100 text-stone-500 p-3 rounded-xl hover:bg-stone-200 transition-colors"
                      title="Envoyer un message vocal"
                    >
                      <Mic size={20} />
                    </button>
                    <input 
                      type="text" 
                      placeholder="Écrivez un petit mot..." 
                      className="flex-1 px-4 py-3 text-base rounded-xl bg-stone-100 border-none outline-none focus:ring-2 focus:ring-rose-200"
                      value={messageInput}
                      onChange={e => setMessageInput(e.target.value)}
                    />
                    <button type="submit" className="bg-rose-500 text-white p-3 rounded-xl hover:bg-rose-600 transition-colors shadow-lg shadow-rose-200">
                      <Send size={20} />
                    </button>
                  </form>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-stone-400 p-8 text-center">
                  <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mb-4">
                    <MessageCircle size={40} className="opacity-50" />
                  </div>
                  <p className="font-bold text-lg">Sélectionnez un voisin pour papoter !</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* VIEW: POST */}
        {activeTab === 'post' && (
          <div className="max-w-2xl mx-auto pb-12">
            <div className="bg-white p-6 md:p-12 rounded-[2.5rem] shadow-xl border-b-8 border-stone-100 relative overflow-hidden">
               {/* Decorative tape */}
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-8 bg-rose-200 opacity-50 transform rotate-1"></div>

               <div className="text-center mb-8 mt-4">
                 <h2 className="font-hand text-3xl md:text-4xl font-bold text-stone-800 mb-2">Une petite annonce ?</h2>
                 <p className="text-stone-500 font-medium text-sm md:text-base">Remplissez cette jolie carte pour partager avec toute la France.</p>
               </div>
              
              <form onSubmit={handlePostListing} className="space-y-6">
                <div className="flex gap-3 md:gap-4 p-2 bg-stone-50 rounded-[2rem] border border-stone-100">
                  <button
                    type="button"
                    onClick={() => setNewListing({...newListing, type: 'offre'})}
                    className={`flex-1 py-3 md:py-4 rounded-[1.5rem] font-bold text-sm md:text-base transition-all duration-300 flex items-center justify-center gap-2 ${newListing.type === 'offre' ? 'bg-emerald-400 text-white shadow-lg' : 'text-stone-400 hover:text-stone-600'}`}
                  >
                    <Heart size={18} /> Je propose
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewListing({...newListing, type: 'demande'})}
                    className={`flex-1 py-3 md:py-4 rounded-[1.5rem] font-bold text-sm md:text-base transition-all duration-300 flex items-center justify-center gap-2 ${newListing.type === 'demande' ? 'bg-amber-400 text-amber-900 shadow-lg' : 'text-stone-400 hover:text-stone-600'}`}
                  >
                    <Smile size={18} /> Je cherche
                  </button>
                </div>

                {/* Image Upload Section */}
                <div className="flex justify-center mb-6">
                  <div 
                    className="w-full h-40 md:h-48 bg-stone-50 rounded-2xl border-2 border-dashed border-stone-300 flex flex-col items-center justify-center cursor-pointer hover:bg-stone-100 transition-colors relative overflow-hidden group touch-manipulation"
                    onClick={() => document.getElementById('listing-image-input').click()}
                  >
                    {newListingImage ? (
                      <>
                        <img src={newListingImage} alt="Preview" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="bg-white/20 p-3 rounded-full backdrop-blur-sm">
                             <Camera className="text-white" size={32} />
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="bg-stone-200 p-4 rounded-full mb-2 text-stone-400 group-hover:scale-110 transition-transform">
                          <Camera size={32} />
                        </div>
                        <p className="font-bold text-stone-500">Ajouter une photo</p>
                        <p className="text-xs text-stone-400">Cliquez pour parcourir</p>
                      </>
                    )}
                    <input 
                      id="listing-image-input"
                      type="file" 
                      className="hidden" 
                      accept="image/*"
                      onChange={handleNewListingImageChange}
                    />
                  </div>
                </div>

                {/* --- NOUVEAU: TOGGLE URGENCE --- */}
                {newListing.type === 'demande' && (
                  <div className="flex items-center justify-between p-4 bg-red-50 rounded-2xl border-2 border-red-100 animate-in fade-in slide-in-from-top-2">
                    <div className="flex items-center gap-3">
                      <div className="bg-red-200 p-2 rounded-full text-red-600">
                        <Siren size={20} />
                      </div>
                      <div>
                        <div className="font-bold text-red-800">C'est une urgence ?</div>
                        <div className="text-xs text-red-600/70 font-medium">Apparaîtra en priorité avec un badge SOS</div>
                      </div>
                    </div>
                    <Toggle 
                      enabled={newListing.isUrgent} 
                      onToggle={() => setNewListing({...newListing, isUrgent: !newListing.isUrgent})} 
                    />
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="ml-4 text-xs font-bold text-stone-400 uppercase">Titre</label>
                    <input 
                      type="text" required placeholder="Ex: Tarte aux pommes..."
                      className="w-full px-6 py-4 text-base rounded-2xl bg-stone-50 border-2 border-transparent focus:bg-white focus:border-rose-300 outline-none transition-all font-bold text-stone-700"
                      value={newListing.title} onChange={e => setNewListing({...newListing, title: e.target.value})}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="ml-4 text-xs font-bold text-stone-400 uppercase">Rubrique</label>
                      <select 
                        className="w-full px-6 py-4 text-base rounded-2xl bg-stone-50 border-2 border-transparent focus:bg-white focus:border-rose-300 outline-none font-bold text-stone-700 appearance-none"
                        value={newListing.category} onChange={e => setNewListing({...newListing, category: e.target.value})}
                      >
                        {CATEGORIES.filter(c => c.id !== 'all').map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="ml-4 text-xs font-bold text-stone-400 uppercase">Prix (Gz)</label>
                      <input 
                        type="number" required min="1" placeholder="20"
                        className="w-full px-6 py-4 text-base rounded-2xl bg-stone-50 border-2 border-transparent focus:bg-white focus:border-rose-300 outline-none font-bold text-stone-700"
                        value={newListing.price} onChange={e => setNewListing({...newListing, price: parseInt(e.target.value)})}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="ml-4 text-xs font-bold text-stone-400 uppercase">Ville & Code Postal</label>
                    <input 
                      type="text" required placeholder="Ex: Bordeaux (33000)"
                      className="w-full px-6 py-4 text-base rounded-2xl bg-stone-50 border-2 border-transparent focus:bg-white focus:border-rose-300 outline-none font-bold text-stone-700"
                      value={newListing.location} onChange={e => setNewListing({...newListing, location: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className="ml-4 text-xs font-bold text-stone-400 uppercase">Dites-nous tout</label>
                    <textarea 
                      required rows="4" placeholder="Racontez-nous..."
                      className="w-full px-6 py-4 text-base rounded-2xl bg-stone-50 border-2 border-transparent focus:bg-white focus:border-rose-300 outline-none resize-none font-medium text-stone-700"
                      value={newListing.description} onChange={e => setNewListing({...newListing, description: e.target.value})}
                    />
                  </div>
                </div>

                <Button variant={newListing.isUrgent ? 'urgent' : 'primary'} className="w-full py-5 text-xl">
                  {newListing.isUrgent ? 'LANCER UN SOS !' : 'Hop, on publie !'}
                </Button>
              </form>
            </div>
          </div>
        )}

        {/* VIEW: PROFILE & SETTINGS */}
        {activeTab === 'profile' && (
          <div className="max-w-3xl mx-auto animate-in fade-in duration-500 pb-12">
            
            {/* --- DEFAULT PROFILE VIEW --- */}
            {settingsView === null && (
              <>
                <div className="bg-white rounded-[2.5rem] md:rounded-[3rem] shadow-xl border-b-8 border-stone-100 overflow-hidden mb-8 relative">
                  <div className="absolute top-4 right-4 z-20">
                    <button 
                      onClick={() => setSettingsView('menu')}
                      className="bg-white/90 p-3 rounded-full shadow-md text-stone-600 hover:text-rose-500 hover:scale-110 transition-all"
                    >
                      <Settings size={24} />
                    </button>
                  </div>
                  <div className="h-40 md:h-48 bg-rose-200 vichy-pattern relative"></div>
                  
                  <div className="px-6 md:px-10 pb-10 flex flex-col items-center -mt-20 relative z-10">
                    <img src={user.avatar} alt="User" className="w-32 h-32 md:w-40 md:h-40 rounded-full border-8 border-white bg-white shadow-lg mb-4" />
                    
                    <h2 className="text-3xl md:text-4xl font-hand font-bold text-stone-800 mb-2">{user.name}</h2>
                    <p className="text-stone-500 font-medium bg-stone-50 px-4 py-2 rounded-xl mb-6 text-sm md:text-base">"{user.bio}"</p>
                    
                    {/* BADGES SECTION */}
                    <div className="flex flex-wrap justify-center gap-2 mb-8">
                      {user.badges.map(badge => (
                        <div key={badge.id} className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${badge.color}`}>
                          <span>{badge.icon}</span> {badge.name}
                        </div>
                      ))}
                      <div className="px-3 py-1 rounded-full text-xs font-bold bg-stone-100 text-stone-400 border border-dashed border-stone-300">
                        + Voir le Mur des Fiertés
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 md:gap-4 w-full max-w-md">
                       <div className="bg-amber-100 p-3 md:p-4 rounded-2xl text-center border-2 border-amber-200 transform rotate-1">
                         <span className="block text-[10px] md:text-xs uppercase font-bold text-amber-600 mb-1">Ma Tirelire</span>
                         <span className="font-hand text-2xl md:text-3xl font-bold text-amber-800">{user.balance} Gz</span>
                       </div>
                       <div className="bg-emerald-100 p-3 md:p-4 rounded-2xl text-center border-2 border-emerald-200 transform -rotate-1">
                         <span className="block text-[10px] md:text-xs uppercase font-bold text-emerald-600 mb-1">Services rendus</span>
                         <span className="font-hand text-2xl md:text-3xl font-bold text-emerald-800">12</span>
                       </div>
                    </div>
                  </div>
                </div>

                {/* --- SECTION MES ANNONCES --- */}
                <div className="bg-white rounded-[2.5rem] p-6 md:p-8 border border-stone-100 shadow-lg mb-8">
                  <h3 className="font-hand font-bold text-2xl text-stone-800 mb-6 flex items-center gap-2">
                    <List size={24} className="text-rose-400" /> Mes Annonces Publiées
                  </h3>
                  {listings.filter(l => l.author === user.name).length > 0 ? (
                    <div className="space-y-4">
                      {listings.filter(l => l.author === user.name).map(item => (
                        <div key={item.id} className="bg-stone-50 p-3 md:p-4 rounded-2xl flex items-center justify-between border border-stone-100 hover:bg-stone-100 transition-colors">
                          <div className="flex items-center gap-3 md:gap-4">
                            <img src={item.image} className="w-12 h-12 rounded-xl object-cover border border-white shadow-sm" alt="" onError={(e) => handleImageError(e, item.image)} />
                            <div>
                              <div className="font-bold text-stone-700 line-clamp-1 text-sm md:text-base">{item.title}</div>
                              <div className="text-[10px] md:text-xs text-stone-400 font-bold uppercase flex items-center gap-1">
                                {new Date(item.date).toLocaleDateString()} • {item.price} Gz
                              </div>
                            </div>
                          </div>
                          <button 
                            onClick={() => deleteListing(item.id)}
                            className="bg-white text-red-400 p-2 rounded-full border border-stone-200 hover:bg-red-50 hover:text-red-600 transition-colors"
                            title="Supprimer l'annonce"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-stone-400 text-sm italic text-center py-4">Vous n'avez rien publié pour l'instant.</p>
                  )}
                </div>

                {/* FAVORITES */}
                {favorites.length > 0 && (
                   <div className="bg-white rounded-[2.5rem] p-6 md:p-8 border border-stone-100 shadow-lg mb-8">
                     <h3 className="font-hand font-bold text-2xl text-stone-800 mb-6 flex items-center gap-2">
                      <Heart size={24} className="text-rose-400 fill-rose-400" /> Mes coups de cœur
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {listings.filter(l => favorites.includes(l.id)).map(item => (
                        <div key={item.id} onClick={() => setSelectedListing(item)} className="flex gap-4 p-3 rounded-2xl border border-stone-100 hover:bg-stone-50 cursor-pointer transition-colors">
                          <img src={item.image} className="w-16 h-16 rounded-xl object-cover" alt="" onError={(e) => handleImageError(e, item.image)} />
                          <div>
                            <div className="font-bold text-stone-700 line-clamp-1">{item.title}</div>
                            <div className="text-xs text-rose-500 font-bold">{item.price} Gz</div>
                          </div>
                        </div>
                      ))}
                    </div>
                   </div>
                )}

                <div className="bg-white rounded-[2.5rem] p-6 md:p-8 border border-stone-100 shadow-lg">
                  <h3 className="font-hand font-bold text-2xl text-stone-800 mb-6 flex items-center gap-2">
                    <Music size={24} className="text-rose-400" /> Carnet de bord
                  </h3>
                  <div className="space-y-4">
                    {[
                      { label: 'Cadeau de bienvenue', date: 'Il y a 2 jours', amount: '+50', color: 'bg-emerald-100 text-emerald-700' },
                      { label: 'Aide au jardin', date: 'Il y a 1 semaine', amount: '+70', color: 'bg-emerald-100 text-emerald-700' },
                      { label: 'Cours de cuisine', date: 'Il y a 3 semaines', amount: '-30', color: 'bg-rose-100 text-rose-700' },
                    ].map((log, i) => (
                       <div key={i} className="bg-stone-50 p-4 rounded-2xl flex items-center justify-between border border-stone-100">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl ${log.color}`}>
                            {log.amount.includes('+') ? <PlusCircle size={20}/> : <Heart size={20}/>}
                          </div>
                          <div>
                            <div className="font-bold text-stone-700">{log.label}</div>
                            <div className="text-xs text-stone-400 font-bold uppercase">{log.date}</div>
                          </div>
                        </div>
                        <div className="font-hand font-bold text-xl text-stone-600">
                          {log.amount} Gz
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* --- SETTINGS MENU --- */}
            {settingsView === 'menu' && (
              <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border-b-8 border-stone-100 animate-in slide-in-from-right-8 duration-300">
                <div className="flex items-center gap-4 mb-8">
                  <button onClick={() => setSettingsView(null)} className="p-2 rounded-full hover:bg-stone-100">
                    <ChevronRight size={24} className="rotate-180" />
                  </button>
                  <h2 className="font-hand text-3xl font-bold text-stone-800">Paramètres</h2>
                </div>
                
                <div className="mb-8">
                  <h3 className="text-xs font-bold text-stone-400 uppercase mb-4 ml-4">Général</h3>
                  <SettingsMenuItem icon={User} label="Mon Compte" onClick={() => setSettingsView('account')} />
                  <SettingsMenuItem icon={Shield} label="Sécurité" onClick={() => setSettingsView('security')} />
                  <SettingsMenuItem icon={Bell} label="Notifications" onClick={() => {}} />
                </div>
                
                <div className="mb-8">
                   <h3 className="text-xs font-bold text-stone-400 uppercase mb-4 ml-4">Support</h3>
                   <SettingsMenuItem icon={MessageCircle} label="Aide & Contact" onClick={() => {}} />
                </div>

                <div className="pt-4 border-t border-stone-100">
                  <SettingsMenuItem icon={LogOut} label="Déconnexion" onClick={() => {}} danger />
                </div>
              </div>
            )}

            {/* --- ACCOUNT EDIT --- */}
            {settingsView === 'account' && (
              <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border-b-8 border-stone-100 animate-in slide-in-from-right-8 duration-300">
                 <div className="flex items-center gap-4 mb-8">
                  <button onClick={() => setSettingsView('menu')} className="p-2 rounded-full hover:bg-stone-100">
                    <ChevronRight size={24} className="rotate-180" />
                  </button>
                  <h2 className="font-hand text-3xl font-bold text-stone-800">Mon Compte</h2>
                </div>

                <form onSubmit={handleUpdateProfile} className="space-y-6">
                  {/* Photo */}
                  <div className="flex justify-center mb-6">
                    <div className="relative">
                      <img src={user.avatar} className="w-32 h-32 rounded-full border-4 border-white shadow-lg bg-rose-100 object-cover" alt=""/>
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileChange} 
                        className="hidden" 
                        accept="image/*"
                      />
                      <button 
                        type="button" 
                        onClick={() => fileInputRef.current.click()}
                        className="absolute bottom-0 right-0 bg-rose-500 text-white p-2 rounded-full shadow-md hover:scale-110 transition-transform"
                      >
                        <Camera size={20} />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="ml-4 text-xs font-bold text-stone-400 uppercase">Prénom</label>
                    <input type="text" value={user.name} onChange={e => setUser({...user, name: e.target.value})} className="w-full px-6 py-4 text-base rounded-2xl bg-stone-50 border-2 border-transparent focus:bg-white focus:border-rose-300 outline-none font-bold text-stone-700" />
                  </div>

                  <div>
                    <label className="ml-4 text-xs font-bold text-stone-400 uppercase">Bio</label>
                    <textarea rows="3" value={user.bio} onChange={e => setUser({...user, bio: e.target.value})} className="w-full px-6 py-4 text-base rounded-2xl bg-stone-50 border-2 border-transparent focus:bg-white focus:border-rose-300 outline-none font-medium text-stone-700 resize-none" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div>
                      <label className="ml-4 text-xs font-bold text-stone-400 uppercase flex items-center gap-1"><Mail size={12}/> Email</label>
                      {/* Email modifiable maintenant */}
                      <input type="email" value={user.email} onChange={e => setUser({...user, email: e.target.value})} className="w-full px-6 py-4 text-base rounded-2xl bg-stone-50 border-2 border-transparent focus:bg-white focus:border-rose-300 outline-none font-medium text-stone-700" />
                    </div>
                    <div>
                      <label className="ml-4 text-xs font-bold text-stone-400 uppercase flex items-center gap-1"><Phone size={12}/> Téléphone</label>
                      <input type="tel" value={user.phone} onChange={e => setUser({...user, phone: e.target.value})} className="w-full px-6 py-4 text-base rounded-2xl bg-stone-50 border-2 border-transparent focus:bg-white focus:border-rose-300 outline-none font-bold text-stone-700" />
                    </div>
                  </div>

                  <Button variant="primary" className="w-full py-4 mt-4">Enregistrer les modifications</Button>
                </form>
              </div>
            )}

            {/* --- SECURITY SETTINGS --- */}
            {settingsView === 'security' && (
              <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border-b-8 border-stone-100 animate-in slide-in-from-right-8 duration-300">
                <div className="flex items-center gap-4 mb-8">
                  <button onClick={() => setSettingsView('menu')} className="p-2 rounded-full hover:bg-stone-100">
                    <ChevronRight size={24} className="rotate-180" />
                  </button>
                  <h2 className="font-hand text-3xl font-bold text-stone-800">Sécurité</h2>
                </div>

                <form onSubmit={handleUpdateSecurity} className="space-y-8">
                  
                  <div className="bg-rose-50 p-6 rounded-3xl border border-rose-100">
                    <h3 className="font-bold text-rose-800 mb-4 flex items-center gap-2"><Lock size={20}/> Mot de passe</h3>
                    <div className="space-y-3">
                       <input type="password" placeholder="Mot de passe actuel" className="w-full px-4 py-3 text-base rounded-xl bg-white border border-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-200" />
                       <input type="password" placeholder="Nouveau mot de passe" className="w-full px-4 py-3 text-base rounded-xl bg-white border border-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-200" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-stone-50 rounded-2xl border border-stone-100">
                    <div>
                      <div className="font-bold text-stone-800 flex items-center gap-2"><Smartphone size={18}/> Double Authentification</div>
                      <div className="text-xs text-stone-400 mt-1">Envoyer un code par SMS</div>
                    </div>
                    <Toggle enabled={user.twoFactorEnabled} onToggle={() => setUser({...user, twoFactorEnabled: !user.twoFactorEnabled})} />
                  </div>

                   <div>
                    <h3 className="ml-4 text-xs font-bold text-stone-400 uppercase mb-2">Appareils connectés</h3>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-4 bg-stone-50 rounded-2xl">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-stone-400 shadow-sm"><Smartphone size={20}/></div>
                           <div>
                             <div className="font-bold text-stone-700">iPhone 13</div>
                             <div className="text-xs text-stone-400">Marseille, FR • Actif maintenant</div>
                           </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-stone-50 rounded-2xl opacity-60">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-stone-400 shadow-sm"><Settings size={20}/></div>
                           <div>
                             <div className="font-bold text-stone-700">MacBook Pro</div>
                             <div className="text-xs text-stone-400">Lyon, FR • Il y a 2 jours</div>
                           </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Button variant="primary" className="w-full py-4">Mettre à jour la sécurité</Button>
                </form>
              </div>
            )}

          </div>
        )}

      </main>

      {/* --- Footer Mobile --- */}
      <nav className="fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-lg border-t-4 border-rose-100 md:hidden flex justify-around py-4 z-50 pb-safe shadow-[0_-5px_20px_rgba(0,0,0,0.05)] rounded-t-[2rem]">
        <button onClick={() => setActiveTab('home')} className={`transition-all active:scale-90 ${activeTab === 'home' ? 'text-rose-500 scale-110' : 'text-stone-300'}`}>
          <Home size={28} strokeWidth={activeTab === 'home' ? 3 : 2} />
        </button>
        <button onClick={() => setActiveTab('messages')} className={`transition-all active:scale-90 ${activeTab === 'messages' ? 'text-rose-500 scale-110' : 'text-stone-300'}`}>
          <MessageCircle size={28} strokeWidth={activeTab === 'messages' ? 3 : 2} />
        </button>
        <button onClick={() => setActiveTab('post')} className={`transition-all active:scale-90 -mt-10 bg-rose-500 text-white p-4 rounded-full shadow-lg shadow-rose-200 border-4 border-white ${activeTab === 'post' ? 'scale-110' : ''}`}>
          <PlusCircle size={32} />
        </button>
        <button onClick={() => setActiveTab('profile')} className={`transition-all active:scale-90 ${activeTab === 'profile' ? 'text-rose-500 scale-110' : 'text-stone-300'}`}>
          <User size={28} strokeWidth={activeTab === 'profile' ? 3 : 2} />
        </button>
      </nav>

      {/* --- Detailed Listing Modal (Bottom Sheet Style) --- */}
      {selectedListing && (
        <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center bg-stone-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-t-[2.5rem] md:rounded-[2.5rem] w-full max-w-2xl h-[85vh] md:h-auto md:max-h-[90vh] overflow-y-auto shadow-2xl animate-in slide-in-from-bottom-10 duration-300 relative">
            <button 
              onClick={() => setSelectedListing(null)}
              className="absolute top-4 right-4 bg-white/50 p-2 rounded-full hover:bg-stone-100 z-10"
            >
              <X size={24} />
            </button>

            <div className="h-64 relative shrink-0">
              <img 
                src={selectedListing.image} 
                className="w-full h-full object-cover" 
                alt={selectedListing.title}
                onError={(e) => handleImageError(e, selectedListing.image)}
              />
              <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent"></div>
            </div>

            <div className="px-6 md:px-8 pb-8 -mt-12 relative">
               <div className="flex justify-between items-end mb-6">
                 <div>
                    <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-hand font-bold shadow-sm border border-stone-100 mb-2 ${selectedListing.type === 'offre' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}`}>
                      {selectedListing.type === 'offre' ? 'Je donne ❤️' : 'Je cherche 🤝'}
                    </span>
                    <h2 className="text-2xl md:text-4xl font-hand font-bold text-stone-800 leading-tight">{selectedListing.title}</h2>
                 </div>
                 <div className="text-right shrink-0">
                    <span className="block text-2xl md:text-3xl font-hand font-bold text-rose-500">{selectedListing.price} Gz</span>
                 </div>
               </div>

               <div className="flex items-center gap-4 mb-8 bg-stone-50 p-4 rounded-2xl border border-stone-100">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedListing.authorAvatar}&backgroundColor=transparent`} className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white shadow-sm" alt=""/>
                  <div className="flex-1">
                    <div className="font-bold text-stone-800 text-lg">{selectedListing.author}</div>
                    <div className="flex items-center gap-1 text-amber-400 text-sm font-bold">
                       <Star size={14} fill="currentColor" />
                       <span className="text-stone-500">{selectedListing.reviews} avis de voisins</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => startConversation(selectedListing.author, selectedListing.authorAvatar)}
                    className="bg-white p-3 rounded-full border border-stone-200 text-stone-500 hover:text-rose-500 hover:border-rose-200 transition-colors"
                  >
                    <MessageCircle size={20} />
                  </button>
               </div>

               <div className="prose prose-stone mb-8">
                 <h3 className="font-bold text-lg mb-2">À propos</h3>
                 <p className="text-stone-600 leading-relaxed text-base md:text-lg">{selectedListing.description}</p>
               </div>

               <div className="flex flex-wrap gap-3 mb-8 text-sm font-bold text-stone-500">
                 <div className="flex items-center gap-2 bg-stone-50 px-4 py-2 rounded-full border border-stone-100">
                   <MapPin size={16} className="text-rose-400" /> {selectedListing.location}
                 </div>
                 <div className="flex items-center gap-2 bg-stone-50 px-4 py-2 rounded-full border border-stone-100">
                   <Calendar size={16} className="text-rose-400" /> Dispo de suite
                 </div>
               </div>

               {/* --- SECTION AVIS (MOCK) --- */}
               <div className="mb-24 md:mb-8 border-t border-stone-100 pt-6">
                  <h3 className="font-bold text-lg mb-4 text-stone-800">Avis des voisins ({MOCK_REVIEWS.length})</h3>
                  <div className="space-y-4">
                    {MOCK_REVIEWS.map(review => (
                      <div key={review.id} className="bg-stone-50 p-4 rounded-2xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-bold text-stone-700">{review.author}</span>
                          <div className="flex text-amber-400">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={12} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "" : "text-stone-300"} />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-stone-600 italic">"{review.text}"</p>
                      </div>
                    ))}
                  </div>
               </div>

               <div className="fixed md:absolute bottom-0 left-0 w-full p-4 bg-white border-t border-stone-100 flex gap-4 pb-8 md:pb-4 rounded-t-[2rem] md:rounded-none z-20 shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
                 <Button variant="outline" className="flex-1 py-4 border-2" onClick={() => setSelectedListing(null)}>
                   Retour
                 </Button>
                 <Button variant="primary" className="flex-[2] py-4" onClick={() => initTransaction(selectedListing)}>
                   {selectedListing.type === 'offre' ? 'Réserver' : 'Proposer mon aide'}
                 </Button>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* --- Transaction/Error Modal --- */}
      {showModal && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-[2.5rem] p-8 max-w-sm w-full shadow-2xl scale-100 animate-in zoom-in-95 duration-300 text-center border-4 border-white relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-4 bg-rose-300 repeating-linear-gradient-45"></div>
            
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto border-4 border-white shadow-lg ${showModal.type === 'success' ? 'bg-emerald-100 text-emerald-500' : 'bg-rose-100 text-rose-500'}`}>
              {showModal.type === 'success' ? <Check size={40} /> : <X size={40} />}
            </div>
            <h3 className="text-3xl font-hand font-bold mb-3 text-stone-800">
              {showModal.type === 'success' ? 'Merveilleux !' : 'Oups...'}
            </h3>
            <p className="text-stone-500 font-medium mb-8 leading-relaxed">
              {showModal.message}
            </p>
            <Button onClick={() => setShowModal(null)} className="w-full justify-center py-4">
              D'accord !
            </Button>
          </div>
        </div>
      )}

    </div>
  );
}

