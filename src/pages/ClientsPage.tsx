import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2, User, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { Card } from '@/components/ui/card';
import { CreateClientModal } from '@/components/CreateClientModal';

// Replace with your actual API URL when ready
// @ts-expect-error - Reserved for future API integration
const API_URL = 'YOUR_API_URL_HERE';

interface Client {
  id: string;
  name: string;
  email: string;
  created_at: string;
  updated_at: string;
}

const DUMMY_CLIENTS: Client[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    created_at: '2024-01-05T10:00:00Z',
    updated_at: '2024-01-05T10:00:00Z',
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael.c@email.com',
    created_at: '2024-01-10T14:30:00Z',
    updated_at: '2024-01-10T14:30:00Z',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily.r@email.com',
    created_at: '2024-01-12T09:15:00Z',
    updated_at: '2024-01-12T09:15:00Z',
  },
  {
    id: '4',
    name: 'David Williams',
    email: 'david.w@email.com',
    created_at: '2024-01-15T16:45:00Z',
    updated_at: '2024-01-15T16:45:00Z',
  },
  {
    id: '5',
    name: 'Jessica Martinez',
    email: 'jessica.m@email.com',
    created_at: '2024-01-18T11:20:00Z',
    updated_at: '2024-01-18T11:20:00Z',
  },
];

export function ClientsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [clients, setClients] = useState<Client[]>([]);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [clientName, setClientName] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    setClients(DUMMY_CLIENTS);
  };

  const handleCreateClient = (newClient: {
    name: string;
    email?: string;
    phone?: string;
    dateOfBirth?: string;
    gender?: string;
  }) => {
    const client: Client = {
      id: String(Date.now()),
      name: newClient.name,
      email: newClient.email || `${newClient.name.toLowerCase().replace(/\s+/g, '.')}@email.com`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setClients([...clients, client]);
    toast({ title: t('clients.clientAdded'), description: t('clients.clientAddedDesc') });
  };

  const handleEditSubmit = async () => {
    if (!clientName.trim()) {
      toast({
        title: 'Error',
        description: 'Client name is required',
        variant: 'destructive',
      });
      return;
    }

    if (editingClient) {
      const updatedClients = clients.map((c) =>
        c.id === editingClient.id
          ? { ...c, name: clientName, updated_at: new Date().toISOString() }
          : c
      );
      setClients(updatedClients);
      toast({ title: 'Client updated', description: 'Client information has been updated.' });
      handleCloseEditDialog();
    }
  };

  const handleDelete = async (id: string) => {
    setClients(clients.filter((c) => c.id !== id));
    toast({ title: t('clients.clientAdded'), description: t('clients.clientAddedDesc') });
  };

  const handleEdit = (client: Client) => {
    setEditingClient(client);
    setClientName(client.name);
    setIsEditDialogOpen(true);
  };

  const handleCloseEditDialog = () => {
    setIsEditDialogOpen(false);
    setEditingClient(null);
    setClientName('');
  };

  return (
    <div className="container max-w-6xl mx-auto p-4 md:p-6 pb-20 md:pb-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">{t('clients.title')}</h1>
            <p className="text-muted-foreground mt-1 text-sm md:text-base">
              {t('clients.allClients')}
            </p>
          </div>

          <Button
            onClick={() => setIsCreateDialogOpen(true)}
            className="gap-2 rounded-full w-full md:w-auto"
          >
            <Plus className="h-4 w-4" />
            {t('clients.addClient')}
          </Button>
        </div>

        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="rounded-3xl">
            <DialogHeader>
              <DialogTitle>Edit Client</DialogTitle>
              <DialogDescription>
                Update client information
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">{t('clients.name')}</label>
                <Input
                  placeholder={t('home.selectClientPlaceholder')}
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="rounded-full"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={handleCloseEditDialog} className="rounded-full">
                {t('clients.cancel')}
              </Button>
              <Button onClick={handleEditSubmit} className="rounded-full">
                Update
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {clients.length === 0 ? (
          <Card className="rounded-2xl p-12">
            <div className="text-center">
              <User className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">{t('clients.noClients')}</h3>
              <p className="text-muted-foreground">
                {t('clients.addClient')}
              </p>
            </div>
          </Card>
        ) : (
          <Card className="rounded-2xl overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('clients.name')}</TableHead>
                  <TableHead className="hidden md:table-cell">{t('clients.email')}</TableHead>
                  <TableHead className="hidden lg:table-cell">Added</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {clients.map((client, index) => (
                  <motion.tr
                    key={client.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="group cursor-pointer hover:bg-muted/50"
                    onClick={() => navigate(`/clients/${client.id}`)}
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-500/10 rounded-full shrink-0">
                          <User className="h-4 w-4 text-blue-500" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-medium">{client.name}</div>
                          <div className="text-sm text-muted-foreground md:hidden flex items-center gap-1 mt-0.5">
                            <Mail className="h-3 w-3" />
                            <span className="truncate">{client.email}</span>
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">
                      {client.email}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell text-muted-foreground">
                      {format(new Date(client.created_at), 'MMM dd, yyyy')}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-1 justify-end">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEdit(client);
                          }}
                          className="rounded-full h-8 w-8"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(client.id);
                          }}
                          className="rounded-full h-8 w-8 hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </Card>
        )}
      </motion.div>

      <CreateClientModal
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        onCreateClient={handleCreateClient}
      />
    </div>
  );
}
