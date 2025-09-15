import http from 'http'

export async function isPortFree(port) {
  return new Promise((resolve) => {
    const server = http.createServer();

    server.once('error', (err) => {
      resolve(err.code !== 'EADDRINUSE');
    });

    server.once('listening', () => {
      server.close();
      resolve(true);
    });

    server.listen(port);
  });
}