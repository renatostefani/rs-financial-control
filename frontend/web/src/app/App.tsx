import { useEffect, useState } from 'react';
import { Alert, AppBar, Box, CircularProgress, Container, Paper, Toolbar, Typography } from '@mui/material';
import { getHealth, type HealthResponse } from '../services/health.service';

export default function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHealth()
      .then(setHealth)
      .catch(() => setError('Não foi possível conectar ao backend. Verifique se a API está em execução.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Box minHeight="100vh" sx={{ bgcolor: '#f5f7fb' }}>
      <AppBar position="static" elevation={0}>
        <Toolbar>
          <Typography variant="h6" component="h1">Controle Financeiro</Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="md" sx={{ py: 5 }}>
        <Paper sx={{ p: 4 }}>
          <Typography variant="h4" gutterBottom>Bem-vindo</Typography>
          <Typography color="text.secondary" paragraph>
            Fundação inicial do controle financeiro familiar.
          </Typography>
          <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>Conexão com o backend</Typography>
          {loading && <CircularProgress size={24} aria-label="Verificando conexão" />}
          {error && <Alert severity="error">{error}</Alert>}
          {health && (
            <Alert severity="success">
              API disponível — status: {health.status}
            </Alert>
          )}
        </Paper>
      </Container>
    </Box>
  );
}
