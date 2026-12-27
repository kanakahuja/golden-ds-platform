import { Hono } from 'hono';
import { cors } from 'hono/cors';

export const app = new Hono().basePath('/api');

app.use('*', cors({
  origin: (origin) => origin || '*',
  allowMethods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

app.get('/health', (c) => c.json({
  status: 'ok',
  service: 'golden-ds-api',
  timestamp: new Date().toISOString(),
}));

app.notFound((c) => c.json({ error: 'Route not found' }, 404));
app.onError((error, c) => {
  console.error('Unhandled API error:', error);
  return c.json({ error: 'Internal server error' }, 500);
});
