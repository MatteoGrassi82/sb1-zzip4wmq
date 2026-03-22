import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mic, ChevronUp, Clock, ArrowUpDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface Client {
  id: string;
  name: string;
  email: string;
}

interface Template {
  id: string;
  name: string;
  description: string;
}

interface Session {
  id: string;
  client_id: string;
  template_id: string;
  session_date: string;
  notes: string;
}

const DUMMY_CLIENTS: Client[] = [
  { id: '1', name: 'Sarah Johnson', email: 'sarah.j@email.com' },
  { id: '2', name: 'Michael Chen', email: 'michael.c@email.com' },
  { id: '3', name: 'Emily Rodriguez', email: 'emily.r@email.com' },
  { id: '4', name: 'David Williams', email: 'david.w@email.com' },
  { id: '5', name: 'Jessica Martinez', email: 'jessica.m@email.com' },
];

const DUMMY_TEMPLATES: Template[] = [
  { id: '1', name: 'Individual Therapy', description: 'Standard individual therapy session' },
  { id: '2', name: 'Couples Therapy', description: 'Couples counseling session' },
  { id: '3', name: 'Group Therapy', description: 'Group therapy session' },
  { id: '4', name: 'Family Therapy', description: 'Family counseling session' },
];

const DUMMY_SESSIONS: Session[] = [
  {
    id: '1',
    client_id: '1',
    template_id: '1',
    session_date: '2024-12-15T10:00:00Z',
    notes: 'Client showed significant progress in managing anxiety. Discussed coping strategies.',
  },
  {
    id: '2',
    client_id: '1',
    template_id: '1',
    session_date: '2024-12-08T10:00:00Z',
    notes: 'Initial assessment completed. Client expressing concerns about work-life balance.',
  },
  {
    id: '3',
    client_id: '2',
    template_id: '2',
    session_date: '2024-11-14T14:00:00Z',
    notes: 'Couples session focused on communication patterns. Both partners engaged well.',
  },
  {
    id: '4',
    client_id: '3',
    template_id: '1',
    session_date: '2024-11-12T11:00:00Z',
    notes: 'Discussed recent life transitions. Client is adapting well to new strategies.',
  },
  {
    id: '5',
    client_id: '4',
    template_id: '4',
    session_date: '2024-10-10T16:00:00Z',
    notes: 'Family therapy session. Made progress on conflict resolution techniques.',
  },
  {
    id: '6',
    client_id: '1',
    template_id: '1',
    session_date: '2024-11-22T10:00:00Z',
    notes: 'Follow-up session. Client is maintaining progress with anxiety management.',
  },
  {
    id: '7',
    client_id: '2',
    template_id: '2',
    session_date: '2024-10-20T14:00:00Z',
    notes: 'Made breakthrough in communication issues. Both partners showing improvement.',
  },
];

const getInitials = (name: string) => {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

const getAvatarColor = (name: string) => {
  const colors = [
    'bg-blue-500',
    'bg-green-500',
    'bg-amber-500',
    'bg-red-500',
    'bg-cyan-500',
    'bg-pink-500',
    'bg-orange-500',
    'bg-teal-500',
  ];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
};

export function SessionsPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [filterClient, setFilterClient] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const getMonthYear = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });
  };

  const filteredAndSortedSessions = useMemo(() => {
    let filtered = DUMMY_SESSIONS;

    if (filterClient !== 'all') {
      filtered = filtered.filter(session => session.client_id === filterClient);
    }

    const sorted = [...filtered].sort((a, b) => {
      const dateA = new Date(a.session_date).getTime();
      const dateB = new Date(b.session_date).getTime();
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });

    return sorted;
  }, [filterClient, sortOrder]);

  const groupedSessions = useMemo(() => {
    const groups: { [key: string]: Session[] } = {};

    filteredAndSortedSessions.forEach(session => {
      const monthYear = getMonthYear(session.session_date);
      if (!groups[monthYear]) {
        groups[monthYear] = [];
      }
      groups[monthYear].push(session);
    });

    return groups;
  }, [filteredAndSortedSessions]);

  const SessionsList = ({ onClick }: { onClick?: () => void }) => (
    <div className="space-y-6">
      {Object.entries(groupedSessions).map(([monthYear, sessions]) => (
        <div key={monthYear}>
          <h3 className="text-sm font-medium text-muted-foreground mb-3 sticky top-0 bg-background py-2">
            {monthYear}
          </h3>
          <div className="grid gap-3">
            {sessions.map((session, index) => {
              const client = DUMMY_CLIENTS.find((c) => c.id === session.client_id);
              const template = DUMMY_TEMPLATES.find((t) => t.id === session.template_id);
              return (
                <motion.div
                  key={session.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card
                    className="p-4 cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => {
                      navigate(`/sessions/${session.id}`);
                      onClick?.();
                    }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-lg">{client?.name}</h3>
                          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                            {template?.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>
                            {formatDate(session.session_date)} at {formatTime(session.session_date)}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                          {session.notes}
                        </p>
                      </div>
                      <ChevronUp className="h-5 w-5 text-muted-foreground rotate-90" />
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      ))}
      {Object.keys(groupedSessions).length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No sessions found for the selected client.
        </div>
      )}
    </div>
  );

  return (
    <>
    <div className="container max-w-6xl mx-auto p-4 md:p-6 pb-20 md:pb-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">{t('sessions.title')}</h1>
              <p className="text-muted-foreground mt-1 text-sm md:text-base">
                {t('sessions.allSessions')}
              </p>
            </div>
            <div className="flex flex-col md:flex-row gap-3 md:items-center">
              <Select value={filterClient} onValueChange={setFilterClient}>
                <SelectTrigger className="w-full md:w-[240px] h-12 rounded-full">
                  <SelectValue placeholder={t('sessions.allClients')}>
                    {filterClient !== 'all' && (
                      <div className="flex items-center gap-2">
                        <Avatar className="h-7 w-7">
                          <AvatarFallback className={`${getAvatarColor(DUMMY_CLIENTS.find(c => c.id === filterClient)?.name || '')} text-white text-xs font-semibold`}>
                            {getInitials(DUMMY_CLIENTS.find(c => c.id === filterClient)?.name || '')}
                          </AvatarFallback>
                        </Avatar>
                        <span>{DUMMY_CLIENTS.find(c => c.id === filterClient)?.name}</span>
                      </div>
                    )}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent className="rounded-2xl">
                  <SelectItem value="all" className="h-12">{t('sessions.allClients')}</SelectItem>
                  {DUMMY_CLIENTS.map((client) => (
                    <SelectItem key={client.id} value={client.id} className="h-14 cursor-pointer">
                      <div className="flex items-center gap-3 py-1">
                        <Avatar className="h-9 w-9">
                          <AvatarFallback className={`${getAvatarColor(client.name)} text-white text-xs font-semibold`}>
                            {getInitials(client.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="font-medium text-sm">{client.name}</span>
                          <span className="text-xs text-muted-foreground">{client.email}</span>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortOrder} onValueChange={(value) => setSortOrder(value as 'newest' | 'oldest')}>
                <SelectTrigger className="w-full md:w-[160px] h-12 rounded-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-2xl">
                  <SelectItem value="newest">
                    <div className="flex items-center gap-2">
                      <ArrowUpDown className="h-4 w-4" />
                      {t('sessions.newestFirst')}
                    </div>
                  </SelectItem>
                  <SelectItem value="oldest">
                    <div className="flex items-center gap-2">
                      <ArrowUpDown className="h-4 w-4" />
                      {t('sessions.oldestFirst')}
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>

              <Button
                onClick={() => navigate('/', { state: { preSelectedClient: filterClient !== 'all' ? filterClient : undefined } })}
                className="gap-2 rounded-full w-full md:w-auto"
              >
                <Mic className="h-4 w-4" />
                {t('home.startSession')}
              </Button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {!isMobile ? (
            <SessionsList />
          ) : (
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-3">
                {t('sessions.recentSessions')}
              </h3>
              <div className="grid gap-3">
                {filteredAndSortedSessions.slice(0, 3).map((session, index) => {
                  const client = DUMMY_CLIENTS.find((c) => c.id === session.client_id);
                  const template = DUMMY_TEMPLATES.find((t) => t.id === session.template_id);
                  return (
                    <motion.div
                      key={session.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Card
                        className="p-4 cursor-pointer hover:shadow-md transition-shadow"
                        onClick={() => navigate(`/sessions/${session.id}`)}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-lg">{client?.name}</h3>
                              <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                                {template?.name}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              <span>
                                {formatDate(session.session_date)} at {formatTime(session.session_date)}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                              {session.notes}
                            </p>
                          </div>
                          <ChevronUp className="h-5 w-5 text-muted-foreground rotate-90" />
                        </div>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
    </>
  );
}
