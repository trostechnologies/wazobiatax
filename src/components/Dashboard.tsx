import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { getUser } from '@/utils/storage';
import { getUserProfile } from '../services/auth';
import {
  Bell,
  Calculator,
  TrendingDown,
  TrendingUp,
  FileText,
  CreditCard,
  PlusCircle,
  Camera,
  Mic,
  BarChart3,
  Clock,
  CheckCircle2,
  AlertCircle,
  Crown,
  Calendar,
  ShieldCheck,
  BookOpen,
  ClipboardList,
  Timer,
  GraduationCap,
  ChevronRight
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from "@/context/LanguageContext";
import { getPlans, Plan, getUserSubscription, UserSubscriptionResponse } from '../services/subscriptions';
import { getComplianceDashboard, ComplianceDashboardResponse } from '../services/compliance';
import { getNotifications } from '../services/notifications';
import { applyLocalReadState } from '../utils/notificationReadState';
import { getLedgerRecords } from '../services/ledger';
import { profileTranslations, type LanguageKey } from '../translations/profile';

interface DashboardProps {
  language?: LanguageKey;
}

type Subscription = 'basic' | 'premium' | 'trial';

const translations = {
  english: {
    complianceScore: "Compliance Score",
    complianceStatus: "Your current tax compliance status",
    needsAttention: "Needs Attention",
    percentageThisMonth: "-2% this month",
    completePendingTasks: "Complete {pendingTasks} pending tasks to reach 70%",
    tasksPending: "{pendingTasks} tasks pending",
    viewActionItems: "View Action Items",
    // Quick Actions
    fileReturn: "File Return",
    payTax: "Pay Tax",
    logTransaction: "Log Transaction",
    scanReceipt: "Scan Receipt",
    voiceAdd: "Voice Add",
    viewReports: "View Reports",

    // Recent Activity descriptions
    foodSupplies: "Food Supplies",
    salesRevenue: "Sales Revenue",
    vatPayment: "VAT Payment",

    // Time labels
    hoursAgo: "{time}h ago",
    daysAgo: "{time}d ago",

    // Deadlines
    vatReturnDue: "VAT Return Due",
    incomeTaxFiling: "Income Tax Filing",
    quarterlyReview: "Quarterly Review",
    daysLeft: "{days} days left",
    upcomingDeadlines: "Upcoming Deadlines",
    viewAll: "View All",
    quickActions: "Quick Actions",
    manageTaxObligations: "Manage your tax obligations",
    recentActivity: "Recent Activity",
  },
  pidgin: {
    complianceScore: "Compliance Score",
    complianceStatus: "How your tax dey currently",
    needsAttention: "Need Small Check",
    percentageThisMonth: "-2% dis month",
    completePendingTasks: "Finish {pendingTasks} pending task make reach 70%",
    tasksPending: "{pendingTasks} task still dey",
    viewActionItems: "See Wetin You Get Do",
    fileReturn: "File Return",
    payTax: "Pay Tax",
    logTransaction: "Log Transaction",
    scanReceipt: "Scan Receipt",
    voiceAdd: "Voice Add",
    viewReports: "View Reports",

    foodSupplies: "Food Supply",
    salesRevenue: "Sales Money",
    vatPayment: "VAT Payment",

    hoursAgo: "{time}h ago",
    daysAgo: "{time}d ago",

    vatReturnDue: "VAT Return Dey Due",
    incomeTaxFiling: "Income Tax Filing",
    quarterlyReview: "Quarterly Review",
    daysLeft: "{days} days remain",
    upcomingDeadlines: "Upcoming Deadlines",
    viewAll: "See Everything",
    quickActions: "Quick Actions",
    manageTaxObligations: "Manage your tax matter",
    recentActivity: "New Activity",
  },
  hausa: {
    complianceScore: "Matsayin Bin Ka'ida",
    complianceStatus: "Matsayin bin ka'idojin haraji na yanzu",
    needsAttention: "Na Bukatar Kulawa",
    percentageThisMonth: "-2% wannan wata",
    completePendingTasks: "Kammala {pendingTasks} ayyuka masu jiran aiki don kai 70%",
    tasksPending: "{pendingTasks} ayyuka na jiran aiki",
    viewActionItems: "Duba Ayyukan da Za a Yi",
    fileReturn: "Gabatar da Rahoton Haraji",
    payTax: "Biya Haraji",
    logTransaction: "Rubuta Ma'amala",
    scanReceipt: "Duba Rasiti",
    voiceAdd: "Shigar da Murya",
    viewReports: "Duba Rahotanni",

    foodSupplies: "Kayan Abinci",
    salesRevenue: "Kuɗin Tallace-tallace",
    vatPayment: "Biyan VAT",

    hoursAgo: "Awanni {time} da suka wuce",
    daysAgo: "Kwanaki {time} da suka wuce",

    vatReturnDue: "Lokacin VAT Ya Yi",
    incomeTaxFiling: "Gabatar da Harajin Kuɗin Shiga",
    quarterlyReview: "Binciken Kwata",
    daysLeft: "Kwanaki {days} sun rage",
    upcomingDeadlines: "Lokutan Ƙarshe Masu Zuwa",
    viewAll: "Duba Duka",
    quickActions: "Ayyuka Masu Sauri",
    manageTaxObligations: "Gudanar da wajibcin haraji naka",
    recentActivity: "Ayyukan Kwanan Nan",
  },
  igbo: {
    complianceScore: "Mkpọtụrụ Iwu",
    complianceStatus: "Ozi gbasara otú ị na-eso ụtụ isi ugbu a",
    needsAttention: "Chọrọ Nlebara Anya",
    percentageThisMonth: "-2% n’ọnwa a",
    completePendingTasks: "Mecha ọrụ {pendingTasks} ndị ka nọ iji ruo 70%",
    tasksPending: "ọrụ {pendingTasks} ka dị",
    viewActionItems: "Lee Ihe Ndị A Ga-eme",
    fileReturn: "Tinye Akwụkwọ Ụtụ",
    payTax: "Kwụ Ụtụ",
    logTransaction: "Debe Mmefu",
    scanReceipt: "Lelee Rẹsịtụ",
    voiceAdd: "Tinye Olu",
    viewReports: "Lee Akụkọ",

    foodSupplies: "Ngwa Nri",
    salesRevenue: "Ego Ahịa",
    vatPayment: "Ịkwụ VAT",

    hoursAgo: "awa {time} gara aga",
    daysAgo: "ụbọchị {time} gara aga",

    vatReturnDue: "VAT Erugo Oge",
    incomeTaxFiling: "Ntinye Ụtụ Ego",
    quarterlyReview: "Nyocha Kwaatọ",
    daysLeft: "Ụbọchị {days} fọdụrụ",
    upcomingDeadlines: "Ụbọchị Mmechi Na-abịa",
    viewAll: "Lee Ha Nille",
    quickActions: "Omume Ngwa Ngwa",
    manageTaxObligations: "Jikwaa ọrụ ụtụ isi gị",
    recentActivity: "Ihe Omume Na-adịbeghị Anya",
  },
  yoruba: {
    complianceScore: "Àwọ̀n Ìfarahan Ìbámu",
    complianceStatus: "Ìpò ìbámu owo-ori rẹ lónìí",
    needsAttention: "Nílò Ìtójú",
    percentageThisMonth: "-2% oṣù yìí",
    completePendingTasks: "Parí iṣẹ́ {pendingTasks} tó kù láti dé 70%",
    tasksPending: "iṣẹ́ {pendingTasks} tó kù",
    viewActionItems: "Wo Àwọn Ìṣe Látàrí",
    fileReturn: "Fí Iroyin Owo-ori",
    payTax: "San Owo-ori",
    logTransaction: "Forúkọ Ìdúnáwò",
    scanReceipt: "Ṣàyẹ̀wò Rẹ́sítì",
    voiceAdd: "Fikun-un Ohùn",
    viewReports: "Wo Àwọn Iroyin",

    foodSupplies: "Ohun Èlò Oúnjẹ",
    salesRevenue: "Owó Títà",
    vatPayment: "Sísan VAT",

    hoursAgo: "wákàtí {time} sẹ́yìn",
    daysAgo: "ọjọ́ {time} sẹ́yìn",

    vatReturnDue: "VAT Gbọdọ̀ Wáyé",
    incomeTaxFiling: "Ìforúkọsílẹ̀ Owo-ori",
    quarterlyReview: "Àyẹ̀wò Kọ́tà",
    daysLeft: "Ọjọ́ {days} kù",
    upcomingDeadlines: "Àwọn Ọjọ́ Ìparí Tó ń Bọ̀",
    viewAll: "Wo Gbogbo",
    quickActions: "Àwọn Ìṣe Kíákíá",
    manageTaxObligations: "Ṣàkóso àwọn ojúṣe owó-ori rẹ",
    recentActivity: "Ìṣe Tó ṣẹ̀ṣẹ̀",
  },
};

export function Dashboard({ language = 'english' }: DashboardProps) {
  const [notificationCount, setNotificationCount] = useState(0);
  // const { language } = useLanguage();
  const t = translations[language];
  const sub = profileTranslations[language].subscription;
  const navigate = useNavigate();
  const user = getUser();
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [apiPlans, setApiPlans] = useState<Plan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState('basic');
  const [userSubscription, setUserSubscription] = useState<UserSubscriptionResponse | null>(null);
  const [subscriptionLoading, setSubscriptionLoading] = useState(true);
  const [complianceData, setComplianceData] = useState<ComplianceDashboardResponse | null>(null);
  const [complianceLoading, setComplianceLoading] = useState(true);

  // Derived compliance values (fallback to defaults while loading)
  const complianceScore = complianceData?.compliance_score ?? 0;
  const pendingTasks = complianceData?.action_items?.length ?? 0;
  const complianceStatus = complianceData?.compliance_status ?? 'Loading...';
  const trendPercentage = complianceData?.trend_percentage ?? 0;
  const needsAttention = complianceData?.needs_attention ?? false;

  // Subscription data — derived from the live subscription endpoint, same as Profile.tsx,
  // instead of a non-existent `currentUser.subscription` field which always fell back to 'basic'.
  // `trial.is_trial` is the real signal for a trial — a missing plan name is not proof of one
  // (a past_due paid plan can also have no plan name resolved yet), which previously caused
  // Home to show a paid plan's name alongside a fabricated "Trial Expires" date.
  const isTrial = userSubscription?.trial?.is_trial === true;
  const trialEndDate = userSubscription?.trial?.trial_end ? new Date(userSubscription.trial.trial_end) : null;
  // The backend can keep returning is_trial:true after the trial_end date has
  // already passed — don't present that stale date as if it's still upcoming.
  const isTrialExpired = isTrial && trialEndDate !== null && trialEndDate.getTime() < Date.now();
  const subscription: Subscription = userSubscription?.plan?.name?.toLowerCase().includes('premium')
    ? 'premium'
    : userSubscription?.plan?.name?.toLowerCase().includes('basic')
      ? 'basic'
      : isTrial
        ? 'trial'
        : 'basic';

  const subscriptionLabels: Record<Subscription, string> = {
    basic: 'Basic',
    premium: 'Premium',
    trial: 'Free Trial',
  };

  const subscriptionType = subscriptionLabels[subscription];
  const subscriptionStatus = userSubscription?.subscription?.status ?? null;
  const isPastDue = subscriptionStatus === 'past_due';


  const quickActions = [
    { id: 'file', labelKey: 'fileReturn', icon: FileText, color: 'bg-blue-50 text-blue-600', screen: '/file-returns' },
    { id: 'pay', labelKey: 'payTax', icon: CreditCard, color: 'bg-emerald-50 text-emerald-600', screen: '/pay-tax' },
    { id: 'log', labelKey: 'logTransaction', icon: PlusCircle, color: 'bg-gray-50 text-gray-600', screen: '/ledger' },
    { id: 'scan', labelKey: 'scanReceipt', icon: Camera, color: 'bg-purple-50 text-purple-600', screen: '/ledger' },
    { id: 'voice', labelKey: 'voiceAdd', icon: Mic, color: 'bg-blue-50 text-blue-600', screen: '/ledger' },
    { id: 'reports', labelKey: 'viewReports', icon: BarChart3, color: 'bg-amber-50 text-amber-600', screen: '/activity' },
  ];

  const [recentActivity, setRecentActivity] = useState<any[]>([]);
  const [recentActivityLoading, setRecentActivityLoading] = useState(true);
  const [recentActivityError, setRecentActivityError] = useState('');

  const upcomingDeadlines = [
    { id: 1, titleKey: 'vatReturnDue', days: 2, priority: 'high', screen: '/file-returns' },
    { id: 2, titleKey: 'incomeTaxFiling', days: 15, priority: 'medium', screen: '/file-returns' },
    { id: 3, titleKey: 'quarterlyReview', days: 28, priority: 'low', screen: '/activity' },
  ];

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getUserProfile();
        setCurrentUser(res.data); // <-- API response shape
        console.log('user data', res.data)
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  useEffect(() => {
    const fetchSubscription = async () => {
      try {
        const res = await getUserSubscription();
        console.log(res);
        setUserSubscription(res);
        if (res.plan && res.plan.name) {
          const isPremium = res.plan.name.toLowerCase().includes('premium');
          setSelectedPlan(isPremium ? 'premium' : 'basic');
        }
      } catch (err) {
        console.error('Failed to fetch subscription:', err);
      } finally {
        setSubscriptionLoading(false);
      }
    };

    fetchSubscription();
  }, []);

  useEffect(() => {
    const fetchCompliance = async () => {
      try {
        const data = await getComplianceDashboard();
        setComplianceData(data);
      } catch (err) {
        console.error('Failed to fetch compliance dashboard:', err);
      } finally {
        setComplianceLoading(false);
      }
    };

    fetchCompliance();
  }, []);

  useEffect(() => {
    const fetchNotificationCount = async () => {
      try {
        const data = await getNotifications();
        const withLocalReadState = applyLocalReadState(data.notifications);
        setNotificationCount(withLocalReadState.filter((n) => !n.is_read).length);
      } catch (err) {
        console.error('Failed to fetch notification count:', err);
      }
    };

    fetchNotificationCount();
  }, []);

  useEffect(() => {
    const fetchRecentActivity = async () => {
      try {
        setRecentActivityLoading(true);
        setRecentActivityError('');
        const res = await getLedgerRecords();
        const records = (res.data || []) as any[];

        const sorted = [...records].sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );

        setRecentActivity(
          sorted.slice(0, 3).map((entry) => {
            const type = (entry.ledger_type || entry.type || 'income').toLowerCase() === 'expense' ? 'expense' : 'income';
            const daysAgo = Math.max(0, Math.floor((Date.now() - new Date(entry.date).getTime()) / 86400000));
            return {
              id: entry.id,
              type,
              amount: `${type === 'income' ? '+' : '-'}₦${Number(entry.amount).toLocaleString()}`,
              label: entry.category || entry.description || 'Ledger entry',
              daysAgo,
            };
          })
        );
      } catch (err: any) {
        console.error('Failed to fetch recent activity:', err);
        setRecentActivityError(err.message || 'Failed to load recent activity');
      } finally {
        setRecentActivityLoading(false);
      }
    };

    fetchRecentActivity();
  }, []);

  const getDynamicPrice = (planType: 'basic' | 'premium', defaultPrice: number) => {
    const plan = apiPlans.find(p => p.name.toLowerCase().includes(planType));
    return plan ? parseFloat(plan.price) : defaultPrice;
  };

  const getDynamicPeriod = (planType: 'basic' | 'premium', defaultPeriod: string) => {
    const plan = apiPlans.find(p => p.name.toLowerCase().includes(planType));
    if (!plan) return defaultPeriod;
    return plan.billing_interval === 'free' ? 'Free Forever' : `per ${plan.billing_interval}`;
  };

  if (loading && !user) return null;
  if (!user && !currentUser) return null;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Status Bar */}
      <div className="h-11 bg-emerald-600 flex items-center justify-between px-6 text-white text-sm">

      </div>

      {/* Header */}
      <div className="bg-white px-6 py-4 flex items-center justify-between border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
            <Calculator className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg">wazobiatax.ng</h1>
            <p className="text-xs text-gray-500">{loading ? "Loading..." : user?.business_name || currentUser?.business_name}</p>
          </div>
        </div>
        <button
          onClick={() => navigate('/notifications')}
          className="relative p-2 hover:bg-gray-100 rounded-lg transition-all"
        >
          <Bell className="w-6 h-6 text-gray-700" />
          {notificationCount > 0 && (
            <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              {notificationCount}
            </span>
          )}
        </button>
      </div>

      {/* Content */}
      <div className="px-6 py-6 space-y-6">
        {/* Compliance Score Card - Live API Data */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg border border-gray-200"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <AnimatePresence mode="wait">
                <motion.h2
                  key={language}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="text-lg mb-1"
                >
                  {translations[language].complianceScore}
                </motion.h2>
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.p
                  key={language}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="text-sm text-gray-600"
                >
                  {translations[language].complianceStatus}
                </motion.p>
              </AnimatePresence>
            </div>
            {complianceLoading ? (
              <span className="px-3 py-1 bg-gray-100 text-gray-400 rounded-full text-xs animate-pulse">...</span>
            ) : needsAttention ? (
              <span className={`px-3 py-1 rounded-full text-xs ${complianceScore < 40 ? 'bg-red-100 text-red-700' :
                complianceScore < 70 ? 'bg-amber-100 text-amber-700' :
                  'bg-emerald-100 text-emerald-700'
                }`}>
                {complianceStatus}
              </span>
            ) : (
              <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs">
                {complianceStatus}
              </span>
            )}
          </div>

          <div className="flex items-center gap-6 mb-4">
            {/* Circular Progress */}
            <div className="relative w-24 h-24">
              <svg className="w-24 h-24 transform -rotate-90">
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="#e5e7eb"
                  strokeWidth="8"
                  fill="none"
                />
                <motion.circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke={
                    complianceScore < 40 ? '#EF4444' :
                      complianceScore < 70 ? '#F59E0B' :
                        '#10B981'
                  }
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 40}`}
                  initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 40 * (1 - complianceScore / 100) }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                {complianceLoading ? (
                  <span className="text-lg text-gray-400 animate-pulse">—</span>
                ) : (
                  <span className="text-2xl text-gray-900">{complianceScore}%</span>
                )}
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              {!complianceLoading && (
                <>
                  <div className="flex items-center gap-2 mb-2">
                    {trendPercentage < 0 ? (
                      <TrendingDown className="w-4 h-4 text-red-500" />
                    ) : trendPercentage > 0 ? (
                      <TrendingUp className="w-4 h-4 text-emerald-500" />
                    ) : null}
                    <span className={`text-sm ${trendPercentage < 0 ? 'text-red-600' :
                      trendPercentage > 0 ? 'text-emerald-600' :
                        'text-gray-500'
                      }`}>
                      {trendPercentage > 0 ? '+' : ''}{trendPercentage}% this month
                    </span>
                  </div>
                  {pendingTasks > 0 && (
                    <p className="text-sm text-gray-700 mb-3">
                      {translations[language].completePendingTasks.replace("{pendingTasks}", String(pendingTasks))}
                    </p>
                  )}
                  <div className="flex items-center gap-2">
                    <div className={`px-2 py-1 rounded text-xs ${pendingTasks === 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                      }`}>
                      {pendingTasks === 0
                        ? '✓ All tasks complete'
                        : translations[language].tasksPending.replace("{pendingTasks}", String(pendingTasks))}
                    </div>
                  </div>
                </>
              )}
              {complianceLoading && (
                <div className="space-y-2 animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-24"></div>
                  <div className="h-3 bg-gray-200 rounded w-36"></div>
                  <div className="h-5 bg-gray-200 rounded w-20"></div>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={() => navigate('/deadlines')}
            className="w-full py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all text-sm"
          >
            {translations[language].viewActionItems}
          </button>
        </motion.div>

        {/* Compliance Breakdown */}
        {complianceData?.breakdown && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
          >
            <h3 className="text-base font-medium mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              Compliance Breakdown
            </h3>
            <div className="space-y-3">
              {[
                { key: 'registration_taxid', label: 'Registration & Tax ID', icon: ClipboardList, color: 'emerald' },
                { key: 'record_keeping', label: 'Record Keeping', icon: BookOpen, color: 'blue' },
                { key: 'returns_filing', label: 'Returns Filing', icon: FileText, color: 'purple' },
                { key: 'timeliness_deadlines', label: 'Timeliness & Deadlines', icon: Timer, color: 'amber' },
                { key: 'education_awareness', label: 'Education & Awareness', icon: GraduationCap, color: 'indigo' },
              ].map((item) => {
                const data = complianceData.breakdown[item.key as keyof typeof complianceData.breakdown];
                const pct = data.max_score > 0 ? (data.score / data.max_score) * 100 : 0;
                const colorMap: Record<string, { bg: string; fill: string; text: string; iconBg: string }> = {
                  emerald: { bg: 'bg-emerald-100', fill: 'bg-emerald-500', text: 'text-emerald-700', iconBg: 'bg-emerald-50' },
                  blue: { bg: 'bg-blue-100', fill: 'bg-blue-500', text: 'text-blue-700', iconBg: 'bg-blue-50' },
                  purple: { bg: 'bg-purple-100', fill: 'bg-purple-500', text: 'text-purple-700', iconBg: 'bg-purple-50' },
                  amber: { bg: 'bg-amber-100', fill: 'bg-amber-500', text: 'text-amber-700', iconBg: 'bg-amber-50' },
                  indigo: { bg: 'bg-indigo-100', fill: 'bg-indigo-500', text: 'text-indigo-700', iconBg: 'bg-indigo-50' },
                };
                const colors = colorMap[item.color];
                return (
                  <div key={item.key} className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${colors.iconBg} shrink-0`}>
                      <item.icon className={`w-4 h-4 ${colors.text}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-700 truncate">{item.label}</span>
                        <span className={`text-xs font-medium ${colors.text}`}>
                          {data.score}/{data.max_score}
                        </span>
                      </div>
                      <div className={`w-full h-1.5 ${colors.bg} rounded-full overflow-hidden`}>
                        <motion.div
                          className={`h-full ${colors.fill} rounded-full`}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Action Items from API */}
        {complianceData?.action_items && complianceData.action_items.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg">Action Items</h3>
              <span className="text-xs text-gray-500">{complianceData.action_items.length} items</span>
            </div>
            <div className="space-y-2">
              {complianceData.action_items.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + index * 0.05 }}
                  onClick={() => navigate('/deadlines')}
                  className={`bg-white rounded-xl p-4 border-l-4 ${item.priority === 'high' ? 'border-red-500' :
                    item.priority === 'medium' ? 'border-amber-500' :
                      'border-blue-500'
                    } shadow-sm hover:shadow-md transition-all cursor-pointer`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${item.priority === 'high' ? 'bg-red-500' :
                        item.priority === 'medium' ? 'bg-amber-500' :
                          'bg-blue-500'
                        }`} />
                      <div>
                        <p className="text-sm">{item.title}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full mt-1 inline-block ${item.priority === 'high' ? 'bg-red-50 text-red-600' :
                          item.priority === 'medium' ? 'bg-amber-50 text-amber-600' :
                            'bg-blue-50 text-blue-600'
                          }`}>
                          {item.priority}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Upcoming Deadlines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg">{translations[language].upcomingDeadlines}</h3>
            <button
              onClick={() => navigate('/deadlines')}
              className="text-sm text-emerald-600 hover:underline"
            >
              {translations[language].viewAll}
            </button>
          </div>
          <div className="space-y-2">
            {upcomingDeadlines.slice(0, 3).map((deadline, index) => (
              <motion.div
                key={deadline.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                onClick={() => navigate(deadline.screen)}
                className={`bg-white rounded-xl p-4 border-l-4 ${deadline.priority === 'high' ? 'border-red-500' :
                  deadline.priority === 'medium' ? 'border-amber-500' :
                    'border-blue-500'
                  } shadow-sm hover:shadow-md transition-all cursor-pointer`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${deadline.priority === 'high' ? 'bg-red-500' :
                      deadline.priority === 'medium' ? 'bg-amber-500' :
                        'bg-blue-500'
                      }`} />
                    <div>
                      <p className="text-sm">{(translations[language] as any)[deadline.titleKey]}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Clock className="w-3 h-3 text-gray-400" />
                        <p className="text-xs text-gray-500">{translations[language].daysLeft.replace('{days}', String(deadline.days))}</p>
                      </div>
                    </div>
                  </div>
                  {deadline.days <= 3 && (
                    <AlertCircle className="w-5 h-5 text-red-500" />
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions - Expanded */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-lg mb-3">{translations[language].quickActions}</h3>
          <p className="text-sm text-gray-600 mb-4">{translations[language].manageTaxObligations}</p>
          <div className="grid grid-cols-3 gap-3">
            {quickActions.map((action, index) => (
              <motion.button
                key={action.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(action.screen)}
                className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all flex flex-col items-center gap-2 border border-gray-100"
              >
                <div className={`w-12 h-12 ${action.color} rounded-xl flex items-center justify-center`}>
                  <action.icon className="w-6 h-6" />
                </div>

                <span className="text-xs text-center text-gray-700">
                  {translations[language][action.labelKey]}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg">{translations[language].recentActivity}</h3>
            <button
              onClick={() => navigate('/activity')}
              className="text-sm text-emerald-600 hover:underline"
            >
              {translations[language].viewAll}
            </button>
          </div>
          <div className="space-y-2">
            {recentActivityLoading && (
              <div className="bg-white rounded-xl p-4 shadow-sm text-center text-sm text-gray-400">
                Loading...
              </div>
            )}
            {!recentActivityLoading && recentActivityError && (
              <div className="bg-white rounded-xl p-4 shadow-sm text-center text-sm text-red-500">
                {recentActivityError}
              </div>
            )}
            {!recentActivityLoading && !recentActivityError && recentActivity.length === 0 && (
              <div className="bg-white rounded-xl p-4 shadow-sm text-center text-sm text-gray-400">
                No activity yet
              </div>
            )}
            {!recentActivityLoading && !recentActivityError && recentActivity.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${activity.type === 'expense' ? 'bg-red-50' : 'bg-emerald-50'
                      }`}>
                      {activity.type === 'expense' ? (
                        <TrendingDown className="w-5 h-5 text-red-600" />
                      ) : (
                        <TrendingUp className="w-5 h-5 text-emerald-600" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm capitalize">{activity.label}</p>
                      <p className="text-xs text-gray-500">
                        {activity.daysAgo === 0 ? 'Today' : translations[language].daysAgo.replace('{time}', String(activity.daysAgo))}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm ${activity.type === 'income' ? 'text-emerald-600' : 'text-gray-900'
                      }`}>
                      {activity.amount}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Subscription Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-lg mb-3">{sub.sectionTitle}</h3>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${subscription === 'premium'
                  ? 'bg-gradient-to-br from-amber-400 to-orange-500'
                  : subscription === 'trial'
                    ? 'bg-blue-50'
                    : 'bg-gray-50'
                  }`}>
                  <Crown className={`w-6 h-6 ${subscription === 'premium'
                    ? 'text-white'
                    : subscription === 'trial'
                      ? 'text-blue-600'
                      : 'text-gray-600'
                    }`} />
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">{sub.currentPlan}</p>
                  <div className="flex items-center gap-2">
                    <p className="text-lg">
                      {userSubscription?.plan?.name || (isTrial ? 'Free Trial' : 'No active plan')}
                    </p>
                    {isTrial && !isTrialExpired && (
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs">
                        {sub.trial}
                      </span>
                    )}
                    {isTrialExpired && (
                      <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded-full text-xs">
                        {sub.trialExpired}
                      </span>
                    )}
                    {isPastDue && (
                      <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded-full text-xs">
                        Past due
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-600">
                      {isPastDue ? 'Payment status' : isTrialExpired ? sub.trialExpired : isTrial ? sub.trialExpires : sub.nextRenewal}
                    </p>
                    <p className="text-sm mt-0.5">
                      {isPastDue
                        ? 'Past due — please update your payment method'
                        : isTrial && trialEndDate
                          ? trialEndDate.toLocaleDateString(
                            "en-US",
                            { year: "numeric", month: "long", day: "numeric" }
                          )
                          : userSubscription?.billing?.next_billing_date
                            ? new Date(userSubscription.billing.next_billing_date).toLocaleDateString(
                              "en-US",
                              { year: "numeric", month: "long", day: "numeric" }
                            )
                            : 'Not available'}
                    </p>
                  </div>
                </div>
                {/* {userSubscription?.plan?.name !== 'Premium Plan' && userSubscription?.plan?.name !== 'Premium Plan (Annual)' && ( */}
                <button
                  onClick={() => navigate('/settings')}
                  className="px-4 py-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-sm rounded-lg hover:shadow-md transition-all flex items-center cursor-pointer gap-1"
                >
                  <Crown className="w-4 h-4" />
                  {userSubscription?.plan?.name?.toLowerCase().includes('basic') || userSubscription?.plan?.name?.toLowerCase().includes('premium') ? sub.changePlan : sub.upgrade}
                </button>
                {/* )} */}
              </div>
            </div>

            {isTrial && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className={`mt-4 p-3 rounded-lg border ${isTrialExpired ? 'bg-red-50 border-red-200' : 'bg-blue-50 border-blue-200'}`}
              >
                <p className={`text-xs ${isTrialExpired ? 'text-red-800' : 'text-blue-800'}`}>
                  {isTrialExpired ? sub.trialExpiredWarning : sub.trialWarning}
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
