
export default () => ({
  app: {
    name: process.env.APP_NAME ?? 'Iranian E-Commerce API',
    environment: process.env.NODE_ENV ?? 'development',
    port: Number(process.env.PORT ?? 3000),
    apiPrefix: process.env.API_PREFIX ?? 'api/v1',
  },

  database: {
    url: process.env.DATABASE_URL,
  },

  security: {
    jwtAccessSecret: process.env.JWT_ACCESS_SECRET,
    jwtRefreshSecret: process.env.JWT_REFRESH_SECRET,
  },
});
