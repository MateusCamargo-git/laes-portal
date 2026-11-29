export async function isolatedContext(browser, base, options) {
  const origin = new URL(base).origin;
  if (!/^http:\/\/127\.0\.0\.1:\d+$/.test(origin)) {
    throw new Error('Browser fixtures require a loopback test server.');
  }
  const context = await browser.newContext({ ...options, serviceWorkers: 'block' });
  await context.route('**/*', route => new URL(route.request().url()).origin === origin
    ? route.continue() : route.abort('blockedbyclient'));
  await context.routeWebSocket('**/*', socket => socket.close());
  return context;
}
