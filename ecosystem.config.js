// PM2 process definition for the Hostinger VPS.
// Usage on the server:
//   pm2 start ecosystem.config.js
//   pm2 save && pm2 startup   # survive reboots
module.exports = {
  apps: [
    {
      name: "solis-insurify",
      // `next start` serves the production build. (With output:"standalone"
      // you may instead point script at ".next/standalone/server.js".)
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3000",
      cwd: "/var/www/solis-insurify-web",
      env: {
        NODE_ENV: "production",
        PORT: "3000",
      },
      instances: 1,
      autorestart: true,
      max_memory_restart: "500M",
    },
  ],
};
