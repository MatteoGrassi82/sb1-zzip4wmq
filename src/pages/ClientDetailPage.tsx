import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Mic,
  Share2,
  Trash2,
  ChevronLeft,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface Client {
  id: string;
  name: string;
  email: string;
  pronouns?: string;
  defaultTemplate?: string;
  dateOfBirth?: {
    month: string;
    day: string;
    year: string;
  };
  clientType?: string;
  lastSession?: string;
}

const DUMMY_CLIENTS: Client[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    pronouns: 'she/her',
    clientType: 'individual',
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael.c@email.com',
    pronouns: 'he/him',
    clientType: 'individual',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily.r@email.com',
    pronouns: 'she/her',
    clientType: 'individual',
  },
  {
    id: '4',
    name: 'David Williams',
    email: 'david.w@email.com',
    pronouns: 'he/him',
    clientType: 'individual',
  },
  {
    id: '5',
    name: 'Jessica Martinez',
    email: 'jessica.m@email.com',
    pronouns: 'she/her',
    clientType: 'individual',
  },
];

export function ClientDetailPage() {
  const { clientId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [client, setClient] = useState<Client | null>(null);
  const [name, setName] = useState('');
  const [pronouns, setPronouns] = useState('');
  const [defaultTemplate, setDefaultTemplate] = useState('');
  const [dobMonth, setDobMonth] = useState('');
  const [dobDay, setDobDay] = useState('');
  const [dobYear, setDobYear] = useState('');
  const [clientType, setClientType] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (clientId) {
      const foundClient = DUMMY_CLIENTS.find((c) => c.id === clientId);
      if (foundClient) {
        setClient(foundClient);
        setName(foundClient.name);
        setPronouns(foundClient.pronouns || '');
        setDefaultTemplate(foundClient.defaultTemplate || '');
        setDobMonth(foundClient.dateOfBirth?.month || '');
        setDobDay(foundClient.dateOfBirth?.day || '');
        setDobYear(foundClient.dateOfBirth?.year || '');
        setClientType(foundClient.clientType || 'individual');
      }
    }
  }, [clientId]);

  const handleSaveChanges = () => {
    toast({
      title: 'Changes saved',
      description: 'Client information has been updated successfully.',
    });
  };

  const handleDeleteClient = () => {
    toast({
      title: 'Client deleted',
      description: 'The client has been removed from your list.',
    });
    navigate('/clients');
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  if (!client) {
    return (
      <div className="container max-w-6xl mx-auto p-4 md:p-6 pb-20 md:pb-6">
        <div className="text-center py-12">
          <p className="text-muted-foreground">Client not found</p>
          <Button
            variant="outline"
            className="mt-4 rounded-full"
            onClick={() => navigate('/clients')}
          >
            Back to Clients
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container max-w-6xl mx-auto p-4 md:p-6 pb-20 md:pb-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <Button
          variant="ghost"
          className="gap-2 rounded-full -ml-2"
          onClick={() => navigate('/clients')}
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Clients
        </Button>

        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20 bg-gradient-to-br from-cyan-300 to-blue-400">
              <AvatarFallback className="text-white text-2xl font-semibold bg-transparent">
                {getInitials(client.name)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl font-bold">{client.name}</h1>
              <p className="text-muted-foreground">
                Last session: {client.lastSession || '-'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button className="gap-2 rounded-full">
              <Mic className="h-4 w-4" />
              Start session
            </Button>
            <Button variant="outline" className="gap-2 rounded-full">
              <Share2 className="h-4 w-4" />
              Assistant
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full justify-start overflow-x-auto rounded-full bg-muted/50">
            <TabsTrigger value="overview" className="rounded-full">
              Overview
            </TabsTrigger>
            <TabsTrigger value="session-prep" className="rounded-full">
              Session Prep
            </TabsTrigger>
            <TabsTrigger value="summary" className="rounded-full">
              Summary
            </TabsTrigger>
            <TabsTrigger value="sessions-notes" className="rounded-full">
              Sessions Notes
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6 mt-6">
            <Card className="rounded-2xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">Personal Information</h2>
                  <Button
                    onClick={handleSaveChanges}
                    variant="outline"
                    className="rounded-full"
                  >
                    Save changes
                  </Button>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-1 flex items-center">
                      <label className="text-sm font-medium">Name</label>
                    </div>
                    <div className="md:col-span-2">
                      <Input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="rounded-full"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-1 flex items-center">
                      <label className="text-sm font-medium">Pronouns</label>
                    </div>
                    <div className="md:col-span-2">
                      <Select value={pronouns} onValueChange={setPronouns}>
                        <SelectTrigger className="rounded-full">
                          <SelectValue placeholder="Select pronouns" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="he/him">He/Him</SelectItem>
                          <SelectItem value="she/her">She/Her</SelectItem>
                          <SelectItem value="they/them">They/Them</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-1 flex items-center">
                      <label className="text-sm font-medium">Default Template</label>
                    </div>
                    <div className="md:col-span-2">
                      <Select value={defaultTemplate} onValueChange={setDefaultTemplate}>
                        <SelectTrigger className="rounded-full">
                          <SelectValue placeholder="Select template" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="birp">BIRP</SelectItem>
                          <SelectItem value="soap">SOAP</SelectItem>
                          <SelectItem value="dap">DAP</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-1 flex items-center">
                      <label className="text-sm font-medium">Date of Birth</label>
                    </div>
                    <div className="md:col-span-2">
                      <div className="flex gap-2">
                        <Select value={dobMonth} onValueChange={setDobMonth}>
                          <SelectTrigger className="rounded-full">
                            <SelectValue placeholder="MM" />
                          </SelectTrigger>
                          <SelectContent>
                            {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
                              <SelectItem key={month} value={String(month).padStart(2, '0')}>
                                {String(month).padStart(2, '0')}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Select value={dobDay} onValueChange={setDobDay}>
                          <SelectTrigger className="rounded-full">
                            <SelectValue placeholder="DD" />
                          </SelectTrigger>
                          <SelectContent>
                            {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                              <SelectItem key={day} value={String(day).padStart(2, '0')}>
                                {String(day).padStart(2, '0')}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Select value={dobYear} onValueChange={setDobYear}>
                          <SelectTrigger className="rounded-full">
                            <SelectValue placeholder="YY" />
                          </SelectTrigger>
                          <SelectContent>
                            {Array.from({ length: 100 }, (_, i) => 2024 - i).map((year) => (
                              <SelectItem key={year} value={String(year).slice(-2)}>
                                {String(year).slice(-2)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-1 flex items-center">
                      <label className="text-sm font-medium">Client Type</label>
                    </div>
                    <div className="md:col-span-2">
                      <Select value={clientType} onValueChange={setClientType}>
                        <SelectTrigger className="rounded-full">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="individual">Individual</SelectItem>
                          <SelectItem value="couple">Couple</SelectItem>
                          <SelectItem value="family">Family</SelectItem>
                          <SelectItem value="group">Group</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t">
                    <div className="md:col-span-1 flex items-center">
                      <label className="text-sm font-medium text-destructive">Delete</label>
                    </div>
                    <div className="md:col-span-2">
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="outline"
                            className="gap-2 rounded-full text-destructive hover:bg-destructive/10 hover:text-destructive border-destructive/20"
                          >
                            <Trash2 className="h-4 w-4" />
                            Delete client
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="rounded-3xl">
                          <AlertDialogHeader>
                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This will permanently delete {client.name} and all associated data.
                              This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel className="rounded-full">Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={handleDeleteClient}
                              className="rounded-full bg-destructive hover:bg-destructive/90"
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="session-prep" className="mt-6">
            <Card className="rounded-2xl">
              <CardContent className="p-12 text-center">
                <p className="text-muted-foreground">Session Prep content coming soon</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="summary" className="mt-6">
            <Card className="rounded-2xl">
              <CardContent className="p-12 text-center">
                <p className="text-muted-foreground">Summary content coming soon</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sessions-notes" className="mt-6">
            <Card className="rounded-2xl">
              <CardContent className="p-12 text-center">
                <p className="text-muted-foreground">Sessions Notes content coming soon</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
